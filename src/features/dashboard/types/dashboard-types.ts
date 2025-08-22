export interface Place {
  id: string;
  name: string;
  country: string;
  description?: string;
  gallery?: string[];
  link?: string;
  countryLogo?: string;
  galleryCount?: number;
  location?: {
    latitude: number;
    longitude: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface Country {
  id: string;
  name: string;
  code: string;
  flag?: string;
}

export interface PlacesResponse {
  places: Place[];
  totalCount: number;
  hasMore: boolean;
}

export interface PlacesFilters {
  search?: string;
  countries?: string[];
}

export interface PlacesParams {
  page?: number;
  limit?: number;
  filters?: PlacesFilters;
}
