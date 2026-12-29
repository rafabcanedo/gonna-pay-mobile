import { ActionSheetIOS } from 'react-native'

export function showLanguagePicker() {
  ActionSheetIOS.showActionSheetWithOptions(
    { options: ['Cancel', 'English', 'Español', 'Português'], cancelButtonIndex: 0 },
    () => {}
  )
}
