import { useTheme } from '@/hooks/use-theme'
import { Plus, QrCode } from 'lucide-react-native'
import { Text, TouchableOpacity, View } from 'react-native'

export function DashboardStats() {
  const { colors } = useTheme()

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
        <Text className="text-base mb-1" style={{ color: colors.onPrimaryMuted }}>
          This Month
        </Text>
        <Text className="font-bold" style={{ color: colors.onPrimary, fontSize: 40 }}>
          $14.283,80
        </Text>
      </View>
    </View>
  )
}
