import { getAuth } from "@react-native-firebase/auth";
import {
  get,
  getDatabase,
  onValue,
  ref,
  remove,
  set,
} from "@react-native-firebase/database";

export interface VisitedPlace {
  placeId: string;
  placeName: string;
  country: string;
  visitedAt: string;
  imageUrl?: string;
}

export class VisitedPlacesService {
  private db: any;
  private auth: any;

  constructor() {
    this.db = getDatabase();
    this.auth = getAuth();
  }

  async addVisitedPlace(place: {
    id: string;
    name: string;
    country: string;
    gallery?: string[];
  }): Promise<void> {
    try {
      const user = this.auth.currentUser;
      if (!user) {
        throw new Error("User not authenticated");
      }

      const visitedPlace: VisitedPlace = {
        placeId: place.id,
        placeName: place.name,
        country: place.country,
        visitedAt: new Date().toISOString(),
        imageUrl:
          place.gallery && place.gallery.length > 0
            ? place.gallery[0]
            : undefined,
      };

      await set(
        ref(this.db, `users/${user.uid}/visitedPlaces/${place.id}`),
        visitedPlace
      );
    } catch (error) {
      console.error("Error adding visited place:", error);
      throw new Error("Failed to add visited place");
    }
  }

  async removeVisitedPlace(placeId: string): Promise<void> {
    try {
      const user = this.auth.currentUser;
      if (!user) {
        throw new Error("User not authenticated");
      }
      await remove(ref(this.db, `users/${user.uid}/visitedPlaces/${placeId}`));
    } catch (error) {
      console.error("Error removing visited place:", error);
      throw new Error("Failed to remove visited place");
    }
  }

  async getVisitedPlaces(): Promise<VisitedPlace[]> {
    try {
      const user = this.auth.currentUser;
      if (!user) {
        throw new Error("User not authenticated");
      }
      const userVisitedRef = ref(this.db, `users/${user.uid}/visitedPlaces`);
      const snapshot = await get(userVisitedRef);

      if (snapshot.exists()) {
        const visitedPlacesData = snapshot.val();
        return Object.values(visitedPlacesData) as VisitedPlace[];
      }

      return [];
    } catch (error) {
      console.error("Error getting visited places:", error);
      throw new Error("Failed to get visited places");
    }
  }

  async isPlaceVisited(placeId: string): Promise<boolean> {
    try {
      const user = this.auth.currentUser;
      if (!user) {
        return false;
      }
      const snapshot = await get(
        ref(this.db, `users/${user.uid}/visitedPlaces/${placeId}`)
      );
      return snapshot.exists();
    } catch (error) {
      console.error("Error checking if place is visited:", error);
      return false;
    }
  }

  subscribeToVisitedPlaces(
    callback: (visitedPlaces: VisitedPlace[]) => void
  ): () => void {
    try {
      const user = this.auth.currentUser;
      if (!user) {
        callback([]);
        return () => {};
      }

      const userVisitedRef = ref(this.db, `users/${user.uid}/visitedPlaces`);

      const unsubscribe = onValue(userVisitedRef, (snapshot) => {
        try {
          if (snapshot.exists()) {
            const visitedPlacesData = snapshot.val();
            const visitedPlaces = Object.values(
              visitedPlacesData
            ) as VisitedPlace[];
            callback(visitedPlaces);
          } else {
            callback([]);
          }
        } catch (error) {
          console.error("Error in visited places subscription:", error);
          callback([]);
        }
      });

      return () => {
        unsubscribe();
      };
    } catch (error) {
      console.error("Error setting up visited places subscription:", error);
      return () => {};
    }
  }

  async toggleVisitedPlace(place: {
    id: string;
    name: string;
    country: string;
    gallery?: string[];
  }): Promise<boolean> {
    try {
      const isVisited = await this.isPlaceVisited(place.id);

      if (isVisited) {
        await this.removeVisitedPlace(place.id);
        return false;
      } else {
        await this.addVisitedPlace(place);
        return true;
      }
    } catch (error) {
      console.error("Error toggling visited place:", error);
      throw new Error("Failed to toggle visited place");
    }
  }
}

export const visitedPlacesService = new VisitedPlacesService();
