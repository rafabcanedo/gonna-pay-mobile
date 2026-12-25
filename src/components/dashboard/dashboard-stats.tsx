import { useState } from 'react'
import { useTheme } from '@/hooks/use-theme'
import { Plus, QrCode, Eye, EyeOff } from 'lucide-react-native'
import { Text, TouchableOpacity, View } from 'react-native'

export function DashboardStats() {
  const { colors } = useTheme()
  const [isVisible, setIsVisible] = useState(true)

  return (
    <View className="flex-row items-center mt-8">
      <View className="gap-3 mr-6">
        <TouchableOpacity
          className="w-14 h-14 rounded-2xl items-center justify-center"
          style={{ backgroundColor: colors.onPrimaryElement }}
        >
          <Plus size={28} color={colors.onPrimaryElementContent} />
        </TouchableOpacity>

        <TouchableOpacity
          className="w-14 h-14 rounded-2xl items-center justify-center"
          style={{ borderWidth: 2, borderColor: colors.onPrimary }}
        >
          <QrCode size={24} color={colors.onPrimary} />
        </TouchableOpacity>
      </View>

      <View className="flex-1 items-end">
        <View className="flex-row items-center gap-2 mb-1">
          <Text className="text-base" style={{ color: colors.onPrimaryMuted }}>
            This Month
          </Text>
          <TouchableOpacity onPress={() => setIsVisible((v) => !v)}>
            {isVisible
              ? <Eye size={18} color={colors.onPrimaryMuted} />
              : <EyeOff size={18} color={colors.onPrimaryMuted} />
            }
          </TouchableOpacity>
        </View>
        <Text className="font-bold" style={{ color: colors.onPrimary, fontSize: 40 }}>
          {isVisible ? '$14.283,80' : '*****'}
        </Text>
      </View>
    </View>
  )
}
