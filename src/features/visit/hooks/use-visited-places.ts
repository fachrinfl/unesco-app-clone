import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  VisitedPlace,
  visitedPlacesService,
} from "../services/visited-places-service";

export const useVisitedPlaces = () => {
  const queryClient = useQueryClient();
  const [realTimeVisitedPlaces, setRealTimeVisitedPlaces] = useState<
    VisitedPlace[]
  >([]);

  const {
    data: visitedPlaces = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["visitedPlaces"],
    queryFn: () => visitedPlacesService.getVisitedPlaces(),
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    const unsubscribe = visitedPlacesService.subscribeToVisitedPlaces(
      (places: VisitedPlace[]) => {
        setRealTimeVisitedPlaces(places);
        queryClient.invalidateQueries({ queryKey: ["visitedPlaces"] });
      }
    );

    return unsubscribe;
  }, [queryClient]);

  const addVisitedPlaceMutation = useMutation({
    mutationFn: (place: any) => visitedPlacesService.addVisitedPlace(place),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["visitedPlaces"] });
    },
  });

  const removeVisitedPlaceMutation = useMutation({
    mutationFn: (placeId: string) =>
      visitedPlacesService.removeVisitedPlace(placeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["visitedPlaces"] });
    },
  });

  const toggleVisitedPlaceMutation = useMutation({
    mutationFn: (place: any) => visitedPlacesService.toggleVisitedPlace(place),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["visitedPlaces"] });
    },
  });

  const isPlaceVisited = (placeId: string): boolean => {
    return realTimeVisitedPlaces.some((place) => place.placeId === placeId);
  };

  return {
    visitedPlaces: realTimeVisitedPlaces,
    isLoading,
    error,
    refetch,
    addVisitedPlace: addVisitedPlaceMutation.mutate,
    removeVisitedPlace: removeVisitedPlaceMutation.mutate,
    toggleVisitedPlace: toggleVisitedPlaceMutation.mutate,
    isPlaceVisited,
    isAdding: addVisitedPlaceMutation.isPending,
    isRemoving: removeVisitedPlaceMutation.isPending,
    isToggling: toggleVisitedPlaceMutation.isPending,
  };
};
