import { Button } from '@/components/ui/button'
import { Colors } from '@/constants/theme'
import { router } from 'expo-router'
import { CircleCheckBig } from 'lucide-react-native'
import { Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const colors = Colors.light

export default function PasswordChangedScreen() {
  const insets = useSafeAreaInsets()

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
        paddingTop: insets.top + 24,
        paddingBottom: insets.bottom + 24,
      }}
    >
      <View className="items-center mb-12">
        <View
          className="w-16 h-16 rounded-2xl items-center justify-center mb-6"
          style={{ backgroundColor: colors.backgroundElement }}
        >
          <CircleCheckBig size={55} color={colors.primary} />
        </View>
        <Text className="text-2xl font-bold mb-2" style={{ color: colors.text }}>
          Password Changed
        </Text>
        <Text className="text-base text-center" style={{ color: colors.textSecondary }}>
          Your password has been updated successfully
        </Text>
      </View>

      <Button
        label="Go to sign in"
        onPress={() => router.replace('/(auth)/signin')}
      />
    </View>
  )
}
