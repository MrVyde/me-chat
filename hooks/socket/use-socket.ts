"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { socket } from "@/lib/socket";
import {
  syncUserPresence,
  updateUserPresence,
} from "@/lib/cache/users";

export function useSocket() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const handleError = (error: Error) => {
      console.error(
        "Socket connection error:",
        error.message
      );
    };

    // Handles the initial presence snapshot sent when the socket connects.
    const handlePresenceSync = ({
      onlineUserIds,
    }: {
      onlineUserIds: string[];
    }) => {

      syncUserPresence(
        queryClient,
        onlineUserIds
      );
    };

    const handleUserOnline = ({
      userId,
    }: {
      userId: string;
    }) => {
      updateUserPresence(
        queryClient,
        userId,
        true,
        null
      );
    };

    const handleUserOffline = ({
      userId,
      lastSeenAt,
    }: {
      userId: string;
      lastSeenAt: string;
    }) => {
      updateUserPresence(
        queryClient,
        userId,
        false,
        lastSeenAt
      );
    };

    socket.on(
      "connect_error",
      handleError
    );

    // Listen for the initial list of users who are already online.
    socket.on(
      "presence:sync",
      handlePresenceSync
    );

    // Listen for users who become online after we connect.
    socket.on(
      "user:online",
      handleUserOnline
    );

    // Listen for users who go offline after we connect.
    socket.on(
      "user:offline",
      handleUserOffline
    );

    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      socket.off(
        "connect_error",
        handleError
      );

      socket.off(
        "presence:sync",
        handlePresenceSync
      );

      socket.off(
        "user:online",
        handleUserOnline
      );

      socket.off(
        "user:offline",
        handleUserOffline
      );

      // ChatLayout owns the authenticated chat connection,
      // so disconnect it when this effect is cleaned up.
      socket.disconnect();
    };
  }, [queryClient]);

  return socket;
}
