"use client"

import { useState, useEffect } from "react"

interface LocationData {
  latitude: number
  longitude: number
  city: string
  state: string
  country: string
  displayName: string
  loading: boolean
  error: string | null
}

export function useLocation() {
  const [location, setLocation] = useState<LocationData>({
    latitude: 0,
    longitude: 0,
    city: "",
    state: "",
    country: "",
    displayName: "",
    loading: true,
    error: null,
  })

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation((prev) => ({
        ...prev,
        loading: false,
        error: "Geolocation is not supported by this browser",
      }))
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=14&addressdetails=1`,
          )
          const data = await response.json()

          if (data && data.address) {
            const address = data.address

            const city =
              address.city ||
              address.town ||
              address.village ||
              address.suburb ||
              address.neighbourhood ||
              address.hamlet ||
              ""

            const state = address.state || address.state_district || ""
            const country = address.country || "India"

            let displayName = ""
            if (city && state) {
              displayName = `${city}, ${state}`
            } else if (city) {
              displayName = city
            } else if (address.county && state) {
              displayName = `${address.county}, ${state}`
            } else if (state) {
              displayName = state
            } else {
              displayName =
                data.display_name?.split(",").slice(0, 2).join(", ") ||
                `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`
            }

            setLocation({
              latitude,
              longitude,
              city,
              state,
              country,
              displayName,
              loading: false,
              error: null,
            })
          } else {
            // Fallback with coordinates
            setLocation({
              latitude,
              longitude,
              city: "",
              state: "",
              country: "India",
              displayName: `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`,
              loading: false,
              error: null,
            })
          }
        } catch (error) {
          setLocation({
            latitude,
            longitude,
            city: "",
            state: "",
            country: "India",
            displayName: `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`,
            loading: false,
            error: null,
          })
        }
      },
      (error) => {
        setLocation((prev) => ({
          ...prev,
          loading: false,
          error: error.message,
          displayName: "Location unavailable",
        }))
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      },
    )
  }, [])

  return location
}
