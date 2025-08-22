import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "@react-native-firebase/auth";
import { AuthError, User } from "../types/auth-types";

export class AuthService {
  private static auth = getAuth();

  static async registerWithEmail(
    email: string,
    password: string,
    displayName: string
  ): Promise<User> {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        this.auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {
        displayName,
      });

      const user: User = {
        uid: userCredential.user.uid,
        email: userCredential.user.email || "",
        displayName: displayName,
        createdAt: new Date(),
      };

      return user;
    } catch (error) {
      const firebaseError = error as any;
      throw this.handleFirebaseError(firebaseError);
    }
  }

  static async signInWithEmail(email: string, password: string): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(
        this.auth,
        email,
        password
      );

      const user: User = {
        uid: userCredential.user.uid,
        email: userCredential.user.email || "",
        displayName: userCredential.user.displayName || "",
        createdAt: new Date(),
      };

      return user;
    } catch (error) {
      const firebaseError = error as any;
      throw this.handleFirebaseError(firebaseError);
    }
  }

  static async sendPasswordResetEmail(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(this.auth, email);
    } catch (error) {
      const firebaseError = error as any;
      throw this.handleFirebaseError(firebaseError);
    }
  }

  static async signOut(): Promise<void> {
    try {
      await signOut(this.auth);
    } catch (error) {
      const firebaseError = error as any;
      throw this.handleFirebaseError(firebaseError);
    }
  }

  static getCurrentUser(): User | null {
    const firebaseUser = this.auth.currentUser;

    if (!firebaseUser) {
      return null;
    }

    return {
      uid: firebaseUser.uid,
      email: firebaseUser.email || "",
      displayName: firebaseUser.displayName || "",
      createdAt: new Date(),
    };
  }

  static onAuthStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(this.auth, (firebaseUser) => {
      if (!firebaseUser) {
        callback(null);
        return;
      }

      const user: User = {
        uid: firebaseUser.uid,
        email: firebaseUser.email || "",
        displayName: firebaseUser.displayName || "",
        createdAt: new Date(),
      };

      callback(user);
    });
  }

  private static handleFirebaseError(error: any): AuthError {
    let message = "An error occurred during authentication";

    switch (error.code) {
      case "auth/email-already-in-use":
        message = "An account with this email already exists";
        break;
      case "auth/invalid-email":
        message = "Please enter a valid email address";
        break;
      case "auth/operation-not-allowed":
        message = "Email/password accounts are not enabled";
        break;
      case "auth/weak-password":
        message = "Password is too weak. Please choose a stronger password";
        break;
      case "auth/user-disabled":
        message = "This account has been disabled";
        break;
      case "auth/user-not-found":
        message = "No account found with this email address";
        break;
      case "auth/wrong-password":
        message = "Incorrect password";
        break;
      case "auth/too-many-requests":
        message = "Too many failed attempts. Please try again later";
        break;
      case "auth/network-request-failed":
        message = "Network error. Please check your connection";
        break;
      case "auth/missing-email":
        message = "Email address is required";
        break;
      case "auth/invalid-action-code":
        message = "Invalid reset link. Please request a new one";
        break;
      case "auth/expired-action-code":
        message = "Reset link has expired. Please request a new one";
        break;
      default:
        message = error.message || "An unexpected error occurred";
    }

    return {
      code: error.code,
      message,
    };
  }
}
