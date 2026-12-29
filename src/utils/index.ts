import { ActionSheetIOS } from 'react-native'

export function showLanguagePicker() {
  ActionSheetIOS.showActionSheetWithOptions(
    { options: ['Cancel', 'Português', 'English', 'Español'], cancelButtonIndex: 0 },
    () => {}
  )
}
