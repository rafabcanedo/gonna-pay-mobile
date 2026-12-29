import { Colors } from '@/constants/theme'
import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ShieldCheck } from 'lucide-react-native'
import { OtpInput } from '@/components/ui/otp-input'
import { Button } from '@/components/ui/button'
import { OTP_CELL_COUNT } from '@/constants'

const colors = Colors.light

export default function VerifyEmailScreen() {
  const insets = useSafeAreaInsets()
  const { email } = useLocalSearchParams<{ email: string }>()
  const [code, setCode] = useState('')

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
          <ShieldCheck size={28} color={colors.primary} />
        </View>
        <Text className="text-2xl font-bold mb-2" style={{ color: colors.text }}>
          Verify Email
        </Text>
        <Text className="text-base text-center" style={{ color: colors.textSecondary }}>
          Enter the 6-digit code sent to{'\n'}
          <Text className="font-semibold" style={{ color: colors.text }}>
            {email}
          </Text>
        </Text>
      </View>

      <View className="gap-6">
        <OtpInput value={code} onChangeText={setCode} cellCount={OTP_CELL_COUNT} />

        <Button
          label="Continue"
          disabled={code.length < OTP_CELL_COUNT}
          onPress={() => router.push('/(auth)/reset-password')}
        />
      </View>

      <View className="items-center mt-8">
        <TouchableOpacity>
          <Text className="text-sm" style={{ color: colors.textSecondary }}>
            {"Didn't receive a code?"}{' '}
            <Text className="font-semibold" style={{ color: colors.primary }}>
              Resend
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}
