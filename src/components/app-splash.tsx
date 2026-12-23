import { Image } from 'expo-image'
import * as SplashScreen from 'expo-splash-screen'
import { useState } from 'react'
import { View } from 'react-native'
import Animated, { Easing, Keyframe, runOnJS } from 'react-native-reanimated'

const DURATION = 700

const exitKeyframe = new Keyframe({
  0: { opacity: 1 },
  25: { opacity: 1 },
  100: { opacity: 0, easing: Easing.out(Easing.quad) },
})

export function AppSplash() {
  const [animate, setAnimate] = useState(false)
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  const logo = (
    <Image
      style={{ width: 240, height: 120 }}
      source={require('@/assets/images/splash-icon.png')}
      contentFit="contain"
    />
  )

  return animate ? (
    <Animated.View
      entering={exitKeyframe.duration(DURATION).withCallback((finished) => {
        'worklet'
        if (finished) runOnJS(setVisible)(false)
      })}
      className="absolute inset-0 bg-[#a1ed6f] items-center justify-center z-[1000]"
    >
      {logo}
    </Animated.View>
  ) : (
    <View
      onLayout={() => {
        SplashScreen.hideAsync().finally(() => setAnimate(true))
      }}
      className="absolute inset-0 bg-[#a1ed6f] items-center justify-center z-[1000]"
    >
      {logo}
    </View>
  )
}
