import { Colors } from '@/constants/theme'
import { router } from 'expo-router'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TextInput } from '@/components/ui/text-input'
import { Button } from '@/components/ui/button'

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
        <TextInput
          label="Email"
          placeholder="your@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          textContentType="none"
          importantForAutofill="no"
        />

        <TextInput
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
          className="items-end"
          onPress={() => router.push('/(auth)/forgot-password')}
        >
          <Text className="text-sm font-semibold" style={{ color: colors.primary }}>
            Forgot password?
          </Text>
        </TouchableOpacity>

        <Button
          label="Login"
          className="mt-2"
          onPress={() => router.replace('/(tabs)')}
        />
      </View>
    </ScrollView>
  )
}
