import { Colors } from '@/constants/theme'
import { router } from 'expo-router'
import { useState } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { KeyRound } from 'lucide-react-native'
import { TextInput } from '@/components/ui/text-input'
import { Button } from '@/components/ui/button'

const colors = Colors.light

export default function ResetPasswordScreen() {
  const insets = useSafeAreaInsets()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [confirmError, setConfirmError] = useState<string | undefined>()

  function handleSave() {
    if (newPassword !== confirmPassword) {
      setConfirmError("Passwords don't match")
      return
    }
    setConfirmError(undefined)
    router.replace('/(auth)/password-changed')
  }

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
          <KeyRound size={28} color={colors.primary} />
        </View>
        <Text className="text-2xl font-bold mb-2" style={{ color: colors.text }}>
          New Password
        </Text>
        <Text className="text-base text-center" style={{ color: colors.textSecondary }}>
          Create a new secure password for your account
        </Text>
      </View>

      <View className="gap-4">
        <TextInput
          label="New Password"
          placeholder="your new password"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          textContentType="oneTimeCode"
          importantForAutofill="no"
          value={newPassword}
          onChangeText={setNewPassword}
        />

        <TextInput
          label="Confirm Password"
          placeholder="confirm your password"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          textContentType="oneTimeCode"
          importantForAutofill="no"
          value={confirmPassword}
          onChangeText={(v) => {
            setConfirmPassword(v)
            if (confirmError) setConfirmError(undefined)
          }}
          error={confirmError}
        />

        <Button
          label="Save Password"
          className="mt-2"
          disabled={!newPassword || !confirmPassword}
          onPress={handleSave}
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
