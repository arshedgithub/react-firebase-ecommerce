import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase.config';

class AuthService {
  // Sign up with email and password
  async signUp(email, password, displayName) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Best-effort profile update; do not fail signup if blocked
      try {
        await updateProfile(user, { displayName });
      } catch (profileError) {
        console.warn('Profile update failed (continuing):', profileError);
      }
      
      // Best-effort Firestore user doc; do not fail signup if blocked/ad-blocked
      try {
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: displayName || '',
          createdAt: new Date(),
          role: 'user'
        });
      } catch (docError) {
        console.warn('Creating user document failed (continuing):', docError);
      }
      
      return user;
    } catch (error) {
      throw new Error(this.getErrorMessage(error.code, error.message));
    }
  }

  async signIn(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      throw new Error(this.getErrorMessage(error.code));
    }
  }

  async signOut() {
    try {
      await signOut(auth);
    } catch (error) {
      throw new Error('Failed to sign out');
    }
  }

  getCurrentUser() {
    return auth.currentUser;
  }

  // Listen to auth state changes
  onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, callback);
  }

  // Get user data from Firestore
  async getUserData(uid) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return userDoc.data();
      }
      return null;
    } catch (error) {
      // Return null on fetch errors (e.g., blocked by ad blockers) to avoid failing UI
      console.warn('Get user data failed (returning null):', error);
      return null;
    }
  }

  // Reset password
  async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      throw new Error(this.getErrorMessage(error.code));
    }
  }

  // Update user profile
  async updateUserProfile(updates) {
    try {
      const user = auth.currentUser;
      if (user) {
        await updateProfile(user, updates);
        // Also update in Firestore
        await setDoc(doc(db, 'users', user.uid), updates, { merge: true });
      }
    } catch (error) {
      throw new Error('Failed to update profile');
    }
  }

  // Error message mapping
  getErrorMessage(errorCode, fallbackMessage) {
    switch (errorCode) {
      case 'auth/email-already-in-use':
        return 'Email is already in use';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters';
      case 'auth/invalid-email':
        return 'Invalid email address';
      case 'auth/user-not-found':
        return 'No user found with this email';
      case 'auth/wrong-password':
        return 'Incorrect password';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please try again later';
      default:
        return fallbackMessage || 'An error occurred. Please try again';
    }
  }
}

export default new AuthService();
