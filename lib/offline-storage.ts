"use client"

export interface OfflineMessage {
  id: string
  content: string
  sender: "user" | "ai"
  timestamp: Date
  language: string
  synced: boolean
  weatherData?: any
  cropData?: any
}

export interface CachedWeatherData {
  location: string
  data: any
  timestamp: Date
  expiresAt: Date
}

export interface CachedCropData {
  cropName: string
  data: any
  timestamp: Date
}

class OfflineStorageManager {
  private dbName = "AgriAdvisorDB"
  private dbVersion = 1
  private db: IDBDatabase | null = null

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.dbVersion)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        this.db = request.result
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result

        // Messages store
        if (!db.objectStoreNames.contains("messages")) {
          const messagesStore = db.createObjectStore("messages", { keyPath: "id" })
          messagesStore.createIndex("timestamp", "timestamp", { unique: false })
          messagesStore.createIndex("synced", "synced", { unique: false })
        }

        // Weather cache store
        if (!db.objectStoreNames.contains("weatherCache")) {
          const weatherStore = db.createObjectStore("weatherCache", { keyPath: "location" })
          weatherStore.createIndex("expiresAt", "expiresAt", { unique: false })
        }

        // Crop data cache store
        if (!db.objectStoreNames.contains("cropCache")) {
          const cropStore = db.createObjectStore("cropCache", { keyPath: "cropName" })
        }

        // Offline queue store
        if (!db.objectStoreNames.contains("offlineQueue")) {
          const queueStore = db.createObjectStore("offlineQueue", { keyPath: "id" })
          queueStore.createIndex("timestamp", "timestamp", { unique: false })
        }
      }
    })
  }

  async saveMessage(message: OfflineMessage): Promise<void> {
    if (!this.db) await this.init()

    const transaction = this.db!.transaction(["messages"], "readwrite")
    const store = transaction.objectStore("messages")
    await store.put(message)
  }

  async getMessages(): Promise<OfflineMessage[]> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["messages"], "readonly")
      const store = transaction.objectStore("messages")
      const index = store.index("timestamp")
      const request = index.getAll()

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  async cacheWeatherData(location: string, data: any): Promise<void> {
    if (!this.db) await this.init()

    const cachedData: CachedWeatherData = {
      location,
      data,
      timestamp: new Date(),
      expiresAt: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
    }

    const transaction = this.db!.transaction(["weatherCache"], "readwrite")
    const store = transaction.objectStore("weatherCache")
    await store.put(cachedData)
  }

  async getCachedWeatherData(location: string): Promise<any | null> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["weatherCache"], "readonly")
      const store = transaction.objectStore("weatherCache")
      const request = store.get(location)

      request.onsuccess = () => {
        const result = request.result
        if (result && new Date() < new Date(result.expiresAt)) {
          resolve(result.data)
        } else {
          resolve(null)
        }
      }
      request.onerror = () => reject(request.error)
    })
  }

  async cacheCropData(cropName: string, data: any): Promise<void> {
    if (!this.db) await this.init()

    const cachedData: CachedCropData = {
      cropName,
      data,
      timestamp: new Date(),
    }

    const transaction = this.db!.transaction(["cropCache"], "readwrite")
    const store = transaction.objectStore("cropCache")
    await store.put(cachedData)
  }

  async getCachedCropData(cropName: string): Promise<any | null> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["cropCache"], "readonly")
      const store = transaction.objectStore("cropCache")
      const request = store.get(cropName)

      request.onsuccess = () => resolve(request.result?.data || null)
      request.onerror = () => reject(request.error)
    })
  }

  async addToOfflineQueue(item: any): Promise<void> {
    if (!this.db) await this.init()

    const queueItem = {
      id: Date.now().toString(),
      ...item,
      timestamp: new Date(),
    }

    const transaction = this.db!.transaction(["offlineQueue"], "readwrite")
    const store = transaction.objectStore("offlineQueue")
    await store.put(queueItem)
  }

  async getOfflineQueue(): Promise<any[]> {
    if (!this.db) await this.init()

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["offlineQueue"], "readonly")
      const store = transaction.objectStore("offlineQueue")
      const request = store.getAll()

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  }

  async clearOfflineQueue(): Promise<void> {
    if (!this.db) await this.init()

    const transaction = this.db!.transaction(["offlineQueue"], "readwrite")
    const store = transaction.objectStore("offlineQueue")
    await store.clear()
  }

  async cleanExpiredCache(): Promise<void> {
    if (!this.db) await this.init()

    const transaction = this.db!.transaction(["weatherCache"], "readwrite")
    const store = transaction.objectStore("weatherCache")
    const index = store.index("expiresAt")
    const request = index.openCursor(IDBKeyRange.upperBound(new Date()))

    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest).result
      if (cursor) {
        cursor.delete()
        cursor.continue()
      }
    }
  }
}

export const offlineStorage = new OfflineStorageManager()
