import { Colors } from '@/constants/theme'
import { router } from 'expo-router'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Input } from '@/components/ui/input'

const colors = Colors.light

export default function SignInScreen() {
  const insets = useSafeAreaInsets()

  return (
    <ScrollView
      className="flex-1 px-6"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: 'center',
        paddingTop: insets.top + 24,
        paddingBottom: insets.bottom + 24,
      }}
    >
      <View className="items-center mb-12">
        <Image
          source={require('../../../assets/images/splash-icon.png')}
          style={{ width: 220, height: 72 }}
          resizeMode="contain"
        />
        <Text className="text-base mt-3" style={{ color: colors.textSecondary }}>
          Sign in to your account
        </Text>
      </View>

      <View className="gap-4">
        <Input
          label="Email"
          placeholder="your@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          textContentType="none"
          importantForAutofill="no"
        />

        <Input
          label="Password"
          placeholder="your password"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          textContentType="oneTimeCode"
          importantForAutofill="no"
        />

        <TouchableOpacity
          className="h-14 rounded-2xl items-center justify-center mt-2"
          style={{ backgroundColor: colors.primary }}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text className="text-base font-semibold" style={{ color: colors.onPrimary }}>
            Login
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}
