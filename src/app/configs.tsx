import { Button } from '@/components/ui/button'
import { Divider } from '@/components/ui/divider'
import { SectionTitle } from '@/components/ui/section-title'
import { SettingsRow } from '@/components/ui/settings-row'
import { THEME_OPTIONS } from '@/constants'
import { useTheme } from '@/hooks/use-theme'
import { useThemeStore } from '@/stores/theme-store'
import { showLanguagePicker } from '@/utils'
import { router } from 'expo-router'
import { ArrowLeft, Bell, ChevronRight, CircleHelp, Globe, MessagesSquare, UserRound } from 'lucide-react-native'
import { useState } from 'react'
import { ScrollView, Switch, Text, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export default function ConfigsScreen() {
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()
  const { mode, setMode } = useThemeStore()
  const [notifications, setNotifications] = useState(false)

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
        Configuration
      </Text>

      <SectionTitle title="PROFILE" />
      <View className="bg-background-element dark:bg-background-element-dark rounded-2xl overflow-hidden">
        <SettingsRow
          Icon={<UserRound size={18} color={colors.textSecondary} />}
          label="Rafael Canedo"
          sublabel="canedotest@gonnapay.com"
          right={<ChevronRight size={18} color={colors.textSecondary} />}
          onPress={() => router.push('/profile')}
        />
      </View>

      <SectionTitle title="PREFERENCES" />
      <View className="bg-background-element dark:bg-background-element-dark rounded-2xl overflow-hidden">
        <SettingsRow
          Icon={<Bell size={18} color={colors.textSecondary} />}
          label="Notifications"
          right={
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: colors.backgroundSelected, true: colors.primary }}
              thumbColor="#fff"
            />
          }
        />
        <Divider />
        <SettingsRow
          Icon={<Globe size={18} color={colors.textSecondary} />}
          label="Language"
          onPress={showLanguagePicker}
          right={
            <View className="flex-row items-center gap-1">
              <Text className="text-text-secondary dark:text-text-secondary-dark" style={{ fontSize: 15 }}>
                English
              </Text>
              <ChevronRight size={18} color={colors.textSecondary} />
            </View>
          }
        />
      </View>

      <SectionTitle title="THEME" />
      <View className="flex-row gap-2">
        {THEME_OPTIONS.map(({ value, Icon }) => (
          <TouchableOpacity
            key={value}
            onPress={() => setMode(value)}
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: mode === value ? colors.primary : colors.backgroundElement,
            }}
          >
            <Icon size={24} color={mode === value ? colors.onPrimary : colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </View>

      <SectionTitle title="SUPPORT" />
      <View className="bg-background-element dark:bg-background-element-dark rounded-2xl overflow-hidden">
        <SettingsRow
          Icon={<CircleHelp size={18} color={colors.textSecondary} />}
          label="Questions & Answers"
          right={<ChevronRight size={18} color={colors.textSecondary} />}
        />
        <Divider />
        <SettingsRow
          Icon={<MessagesSquare size={18} color={colors.textSecondary} />}
          label="Discord"
          right={<ChevronRight size={18} color={colors.textSecondary} />}
        />
      </View>

      <Button
        variant="warning"
        label="Sign Out"
        onPress={() => { }}
        style={{ marginTop: 32 }}
      />
    </ScrollView>
  )
}
