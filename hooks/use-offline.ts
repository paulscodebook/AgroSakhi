"use client"

import { useState, useEffect } from "react"
import { offlineStorage } from "@/lib/offline-storage"

export function useOffline() {
  const [isOnline, setIsOnline] = useState(true)
  const [pendingSync, setPendingSync] = useState(0)

  useEffect(() => {
    // Initialize offline storage
    offlineStorage.init()

    // Set initial online status
    setIsOnline(navigator.onLine)

    // Listen for online/offline events
    const handleOnline = async () => {
      setIsOnline(true)
      await syncOfflineData()
    }

    const handleOffline = () => {
      setIsOnline(false)
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    // Check pending sync items on mount
    checkPendingSync()

    // Clean expired cache periodically
    const cleanupInterval = setInterval(
      () => {
        offlineStorage.cleanExpiredCache()
      },
      5 * 60 * 1000,
    ) // Every 5 minutes

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
      clearInterval(cleanupInterval)
    }
  }, [])

  const syncOfflineData = async () => {
    try {
      const queue = await offlineStorage.getOfflineQueue()
      setPendingSync(queue.length)

      for (const item of queue) {
        try {
          // Process each queued item
          if (item.type === "message") {
            // Sync message with server
            console.log("Syncing message:", item)
          } else if (item.type === "weather_request") {
            // Retry weather request
            console.log("Retrying weather request:", item)
          }
        } catch (error) {
          console.error("Failed to sync item:", error)
        }
      }

      // Clear queue after successful sync
      await offlineStorage.clearOfflineQueue()
      setPendingSync(0)
    } catch (error) {
      console.error("Sync failed:", error)
    }
  }

  const checkPendingSync = async () => {
    try {
      const queue = await offlineStorage.getOfflineQueue()
      setPendingSync(queue.length)
    } catch (error) {
      console.error("Failed to check pending sync:", error)
    }
  }

  const addToOfflineQueue = async (item: any) => {
    await offlineStorage.addToOfflineQueue(item)
    setPendingSync((prev) => prev + 1)
  }

  return {
    isOnline,
    pendingSync,
    addToOfflineQueue,
    syncOfflineData,
  }
}
