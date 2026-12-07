'use client';

import { codegenNativeCommands, codegenNativeComponent } from 'react-native';

// eslint-disable-next-line @typescript-eslint/ban-types

export const Commands = codegenNativeCommands({
  supportedCommands: ['selectDetent']
});
export default codegenNativeComponent('RNSScreen', {
  interfaceOnly: true
});
//# sourceMappingURL=ScreenNativeComponent.js.map