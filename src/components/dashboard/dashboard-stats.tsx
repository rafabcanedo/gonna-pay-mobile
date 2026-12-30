import { useTheme } from '@/hooks/use-theme'
import { Eye, EyeOff, Plus, QrCode } from 'lucide-react-native'
import { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

export function DashboardStats() {
  const { colors } = useTheme()
  const [isVisible, setIsVisible] = useState(true)

  return (
    <View className="flex-row items-center mt-8">
      <View className="gap-3 mr-6">
        <TouchableOpacity className="w-14 h-14 rounded-2xl items-center justify-center bg-on-primary-element dark:bg-on-primary-element-dark">
          <Plus size={28} color={colors.onPrimaryElementContent} />
        </TouchableOpacity>

        <TouchableOpacity className="w-14 h-14 rounded-2xl items-center justify-center border-2 border-on-primary dark:border-on-primary-dark">
          <QrCode size={24} color={colors.onPrimary} />
        </TouchableOpacity>
      </View>

      <View className="flex-1 items-end">
        <View className="flex-row items-center gap-2 mb-1">
          <Text className="text-base text-on-primary-muted dark:text-on-primary-muted-dark">
            This Month
          </Text>
          <TouchableOpacity onPress={() => setIsVisible((v) => !v)}>
            {isVisible
              ? <Eye size={18} color={colors.onPrimaryMuted} />
              : <EyeOff size={18} color={colors.onPrimaryMuted} />
            }
          </TouchableOpacity>
        </View>
        <Text className="font-bold text-on-primary dark:text-on-primary-dark" style={{ fontSize: 40 }}>
          {isVisible ? 'R$14.283,80' : '*****'}
        </Text>
      </View>
    </View>
  )
}
