import { Globe, Wifi, WifiOff } from "lucide-react"

interface RealWorldIndicatorProps {
  isOnline: boolean
  isUsingRealData: boolean
}

export function RealWorldIndicator({ isOnline, isUsingRealData }: RealWorldIndicatorProps) {
  return (
    <div className="flex items-center gap-2 text-xs">
      {isOnline ? (
        <div className="flex items-center gap-1 text-green-600">
          <Wifi className="w-3 h-3" />
          <span>Online</span>
        </div>
      ) : (
        <div className="flex items-center gap-1 text-orange-600">
          <WifiOff className="w-3 h-3" />
          <span>Offline</span>
        </div>
      )}

      {isUsingRealData && (
        <div className="flex items-center gap-1 text-blue-600">
          <Globe className="w-3 h-3" />
          <span>Real-time data</span>
        </div>
      )}
    </div>
  )
}
