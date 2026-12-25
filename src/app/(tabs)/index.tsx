import { View, ScrollView, Dimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useTheme } from '@/hooks/use-theme'
import { ScreenHeader } from '@/components/ui/screen-header'
import { DashboardStats } from '@/components/dashboard/dashboard-stats'
import { QuickActions } from '@/components/dashboard/quick-actions'
import { CostsList } from '@/components/dashboard/recent-costs-list'
import { MOCK_TRANSACTIONS, MOCK_RECENT_COSTS } from '@/mock/dashboard'
import { MOCK_USER_NAME } from '@/constants/mock'

const { height: screenHeight } = Dimensions.get('window')

export default function DashboardScreen() {
  const { colors } = useTheme()
  const insets = useSafeAreaInsets()

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            minHeight: screenHeight * 0.45,
            backgroundColor: colors.primary,
            borderBottomLeftRadius: 32,
            borderBottomRightRadius: 32,
            paddingTop: insets.top + 16,
            paddingHorizontal: 24,
            paddingBottom: 32,
          }}
        >
          <ScreenHeader name={MOCK_USER_NAME} />
          <DashboardStats />
          <QuickActions />
        </View>

        <View style={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 48, gap: 32 }}>
          <CostsList title="Transactions" items={MOCK_TRANSACTIONS} />
          <CostsList title="Recent Costs" items={MOCK_RECENT_COSTS} />
        </View>
      </ScrollView>
    </View>
  )
}
