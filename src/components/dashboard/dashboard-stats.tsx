import { View, Text, TouchableOpacity } from 'react-native'
import { Plus, QrCode } from 'lucide-react-native'

export function DashboardStats() {
  return (
    <View className="flex-row items-center mt-8">
      <View className="gap-3 mr-6">
        <TouchableOpacity
          className="w-14 h-14 rounded-2xl items-center justify-center"
          style={{ backgroundColor: '#0E0E0C' }}
        >
          <Plus size={28} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          className="w-14 h-14 rounded-2xl items-center justify-center"
          style={{ borderWidth: 2, borderColor: '#0E0E0C' }}
        >
          <QrCode size={24} color="#0E0E0C" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 items-center">
        <Text className="text-base mb-1" style={{ color: 'rgba(14, 14, 12, 0.6)' }}>
          This Month
        </Text>
        <Text className="font-bold" style={{ color: '#0E0E0C', fontSize: 40 }}>
          $12,840
        </Text>
      </View>
    </View>
  )
}
