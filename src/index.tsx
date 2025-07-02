import {
  EventSubscriptionVendor,
  NativeEventEmitter,
  NativeModule,
  NativeModules,
  Platform,
} from 'react-native';
import { RNTelinkBle } from 'react-native-telink-ble/src/RNTelinkBle';

const TelinkBle: RNTelinkBle & EventSubscriptionVendor & NativeModule =
  NativeModules.TelinkBle;

TelinkBle.eventEmitter = new NativeEventEmitter(TelinkBle);

Object.setPrototypeOf(TelinkBle, RNTelinkBle.prototype);

if (Platform.OS === 'ios') {
  TelinkBle.setDelegateForIOS();
}

export default TelinkBle;
export type { DeviceInfo } from 'react-native-telink-ble/src/DeviceInfo';
export * from 'react-native-telink-ble/src/helpers/native';
export type { HSL } from 'react-native-telink-ble/src/HSL';
export { RNTelinkBle };
