import {
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { DataProcessor } from "../services/data-processor";
import { Place, PlacesParams } from "../types/dashboard-types";

export const usePlaces = (params: PlacesParams = {}) => {
  const queryClient = useQueryClient();
  const [realTimePlaces, setRealTimePlaces] = useState<Place[]>([]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["places", params],
    queryFn: async ({ pageParam = 1 }) => {
      return await DataProcessor.getPlaces({
        ...params,
        page: pageParam,
      });
    },
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.hasMore) {
        return allPages.length + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });

  useEffect(() => {
    const unsubscribe = DataProcessor.subscribeToPlaces((places: Place[]) => {
      setRealTimePlaces(places);

      queryClient.invalidateQueries({ queryKey: ["places"] });
    }, params.filters);

    return unsubscribe;
  }, [params.filters, queryClient]);

  const allPlaces = data?.pages.flatMap((page) => page.places) || [];

  const places = realTimePlaces.length > 0 ? realTimePlaces : allPlaces;

  return {
    places,
    isLoading,
    error,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
    totalCount: data?.pages[0]?.totalCount || 0,
  };
};

export const useCountries = () => {
  return useQuery({
    queryKey: ["countries"],
    queryFn: DataProcessor.getCountries,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const usePlace = (id: string) => {
  return useQuery({
    queryKey: ["place", id],
    queryFn: () => DataProcessor.getPlaceById(id),
    enabled: !!id,
  });
};
