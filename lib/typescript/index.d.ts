import { EventSubscriptionVendor, NativeModule } from 'react-native';
import { RNTelinkBle } from 'react-native-telink-ble/lib/typescript/RNTelinkBle';
declare const TelinkBle: RNTelinkBle & EventSubscriptionVendor & NativeModule;
export default TelinkBle;
export type { DeviceInfo } from 'react-native-telink-ble/lib/typescript/DeviceInfo';
export * from 'react-native-telink-ble/lib/typescript/helpers/native';
export type { HSL } from 'react-native-telink-ble/lib/typescript/HSL';
export { RNTelinkBle };
//# sourceMappingURL=index.d.ts.map
