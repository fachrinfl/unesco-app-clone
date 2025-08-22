import {
  get,
  getDatabase,
  onValue,
  ref,
} from "@react-native-firebase/database";
import {
  Place,
  PlacesFilters,
  PlacesParams,
  PlacesResponse,
} from "../types/dashboard-types";

export class DataProcessor {
  private static db = getDatabase();
  private static placesRef = ref(this.db, "places");

  private static processPlaceData(placeKey: string, placeData: any): Place {
    const rawPlace = placeData as any;

    let gallery: string[] = [];
    if (rawPlace.gallery && Array.isArray(rawPlace.gallery)) {
      gallery = rawPlace.gallery
        .map((img: any) => {
          if (typeof img === "string") {
            return img;
          } else if (img && typeof img === "object" && img.image) {
            return img.image;
          }
          return null;
        })
        .filter((url: string | null) => url && url.trim() !== "");
    }

    return {
      id: placeKey,
      name: rawPlace.name || "Unknown Place",
      description: rawPlace.description || rawPlace.search_text || "",
      gallery: gallery,
      country: rawPlace.country_name || rawPlace.country || "Unknown Country",
      link: rawPlace.link || "",
      countryLogo: rawPlace.country_logo || "",
      galleryCount: rawPlace.gallery_count || gallery.length,
      createdAt: rawPlace.created_at || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  static async getAllPlaces(): Promise<Place[]> {
    try {
      const snapshot = await get(this.placesRef);
      const allPlaces: Place[] = [];

      if (snapshot.exists()) {
        const placesData = snapshot.val();

        Object.entries(placesData).forEach(
          ([placeKey, placeData]: [string, any]) => {
            const place = this.processPlaceData(placeKey, placeData);
            allPlaces.push(place);
          }
        );
      }

      return allPlaces;
    } catch (error) {
      console.error("Error processing places:", error);
      throw new Error("Failed to process places data");
    }
  }

  static async getPlaces(params: PlacesParams = {}): Promise<PlacesResponse> {
    try {
      const { page = 1, limit = 20, filters = {} } = params;
      const { search, countries } = filters;

      const allPlaces = await this.getAllPlaces();
      let filteredPlaces = [...allPlaces];

      if (search) {
        filteredPlaces = filteredPlaces.filter(
          (place) =>
            place.name.toLowerCase().includes(search.toLowerCase()) ||
            (place.description || "")
              .toLowerCase()
              .includes(search.toLowerCase())
        );
      }

      if (countries && countries.length > 0) {
        filteredPlaces = filteredPlaces.filter((place) =>
          countries.includes(place.country)
        );
      }

      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedPlaces = filteredPlaces.slice(startIndex, endIndex);

      return {
        places: paginatedPlaces,
        totalCount: filteredPlaces.length,
        hasMore: endIndex < filteredPlaces.length,
      };
    } catch (error) {
      console.error("Error getting places:", error);
      throw new Error("Failed to get places");
    }
  }

  static async getCountries(): Promise<string[]> {
    try {
      const allPlaces = await DataProcessor.getAllPlaces();
      const countries = new Set<string>();

      allPlaces.forEach((place) => {
        if (place.country) {
          countries.add(place.country);
        }
      });

      return Array.from(countries).sort();
    } catch (error) {
      console.error("Error getting countries:", error);
      throw new Error("Failed to get countries");
    }
  }

  static subscribeToPlaces(
    callback: (places: Place[]) => void,
    filters: PlacesFilters = {}
  ): () => void {
    const { search, countries } = filters;

    const unsubscribe = onValue(this.placesRef, async (snapshot) => {
      try {
        const allPlaces: Place[] = [];

        if (snapshot.exists()) {
          const placesData = snapshot.val();

          Object.entries(placesData).forEach(
            ([placeKey, placeData]: [string, any]) => {
              const place = this.processPlaceData(placeKey, placeData);
              allPlaces.push(place);
            }
          );
        }

        let filteredPlaces = [...allPlaces];

        if (search) {
          filteredPlaces = filteredPlaces.filter(
            (place) =>
              place.name.toLowerCase().includes(search.toLowerCase()) ||
              (place.description || "")
                .toLowerCase()
                .includes(search.toLowerCase())
          );
        }

        if (countries && countries.length > 0) {
          filteredPlaces = filteredPlaces.filter((place) =>
            countries.includes(place.country)
          );
        }

        callback(filteredPlaces);
      } catch (error) {
        console.error("Error in real-time subscription:", error);
        callback([]);
      }
    });

    return () => {
      unsubscribe();
    };
  }

  static async getPlaceById(id: string): Promise<Place | null> {
    try {
      const allPlaces = await this.getAllPlaces();
      return allPlaces.find((place) => place.id === id) || null;
    } catch (error) {
      console.error("Error getting place by ID:", error);
      throw new Error("Failed to get place");
    }
  }

  static async getPlacesByCountry(countryName: string): Promise<Place[]> {
    try {
      const allPlaces = await this.getAllPlaces();
      return allPlaces.filter((place) => place.country === countryName);
    } catch (error) {
      console.error("Error getting places by country:", error);
      throw new Error("Failed to get places by country");
    }
  }
}
