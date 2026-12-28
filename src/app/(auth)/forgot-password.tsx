import { Colors } from '@/constants/theme'
import { router } from 'expo-router'
import { useState } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Mail } from 'lucide-react-native'
import { TextInput } from '@/components/ui/text-input'
import { Button } from '@/components/ui/button'

const colors = Colors.light

export default function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets()
  const [email, setEmail] = useState('')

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
        <View
          className="w-16 h-16 rounded-2xl items-center justify-center mb-6"
          style={{ backgroundColor: colors.backgroundElement }}
        >
          <Mail size={28} color={colors.primary} />
        </View>
        <Text className="text-2xl font-bold mb-2" style={{ color: colors.text }}>
          Forgot Password
        </Text>
        <Text className="text-base text-center" style={{ color: colors.textSecondary }}>
          Enter your email and we'll send you a verification code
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
          value={email}
          onChangeText={setEmail}
        />

        <Button
          label="Send Code"
          className="mt-2"
          disabled={!email}
          onPress={() => router.push({ pathname: '/(auth)/verify-email', params: { email } })}
        />
      </View>

      <View className="items-center mt-8">
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-sm" style={{ color: colors.textSecondary }}>
            Back to{' '}
            <Text className="font-semibold" style={{ color: colors.primary }}>
              sign in
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}
