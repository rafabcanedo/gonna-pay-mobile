import { NativeTabs } from 'expo-router/native-tabs'
import { Platform } from 'react-native'
import { useTheme } from '@/hooks/use-theme'

export default function TabsLayout() {
  const { colors } = useTheme()

  return (
    <NativeTabs
      tintColor={colors.primary}
      iconColor={Platform.OS === 'android' ? { default: colors.textSecondary, selected: colors.primary } : undefined}
      backgroundColor={Platform.OS === 'android' ? colors.background : undefined}
      indicatorColor={Platform.OS === 'android' ? `${colors.primary}26` : undefined}
      rippleColor={Platform.OS === 'android' ? `${colors.primary}33` : undefined}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'rectangle.grid.3x2', selected: 'rectangle.grid.3x2.fill' }}
          md="dashboard"
        />
        <NativeTabs.Trigger.Label>Dashboard</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="costs">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'centsign.circle', selected: 'centsign.circle.fill' }}
          md="monetization_on"
        />
        <NativeTabs.Trigger.Label>Costs</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="groups">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'person.3', selected: 'person.3.fill' }}
          md="groups"
        />
        <NativeTabs.Trigger.Label>Groups</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="contacts">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'person.2', selected: 'person.2.fill' }}
          md="people"
        />
        <NativeTabs.Trigger.Label>Contacts</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}
