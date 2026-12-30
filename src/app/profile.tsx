import { useState } from 'react'
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ArrowLeft, UserRound } from 'lucide-react-native'
import { router } from 'expo-router'
import { useTheme } from '@/hooks/use-theme'
import { TextInput } from '@/components/ui/text-input'
import { Button } from '@/components/ui/button'

export default function ProfileScreen() {
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()

  const [name, setName] = useState('Rafael Canedo')
  const [email, setEmail] = useState('canedotest@gonnapay.com')
  const [phone, setPhone] = useState('')

  function handleDeleteAccount() {
    Alert.alert(
      'Delete Account',
      'This action is permanent. All your data will be lost.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {} },
      ]
    )
  }

  return (
    <ScrollView
      className="flex-1 bg-background dark:bg-background-dark"
      contentContainerStyle={{
        paddingTop: insets.top + 16,
        paddingHorizontal: 24,
        paddingBottom: insets.bottom + 48,
      }}
    >
      <TouchableOpacity onPress={() => router.back()}>
        <ArrowLeft size={24} color={colors.text} />
      </TouchableOpacity>

      <Text className="text-2xl font-bold mt-6 text-text dark:text-text-dark">
        Profile
      </Text>

      <View className="items-center mt-8 mb-8">
        <View className="w-20 h-20 rounded-full items-center justify-center bg-background-element dark:bg-background-element-dark">
          <UserRound size={40} color={colors.textSecondary} />
        </View>
      </View>

      <View className="gap-4">
        <TextInput
          label="Name"
          value={name}
          onChangeText={setName}
          placeholder="Your name"
        />
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="your@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          label="Phone"
          value={phone}
          onChangeText={setPhone}
          placeholder="+1 000 000 0000"
          keyboardType="phone-pad"
        />
      </View>

      <Button
        variant="primary"
        label="Save Changes"
        onPress={() => {}}
        style={{ marginTop: 24 }}
      />

      <Button
        variant="warning"
        label="Delete Account"
        onPress={handleDeleteAccount}
        style={{ marginTop: 16 }}
      />
    </ScrollView>
  )
}
