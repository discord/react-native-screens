'use client';

import { codegenNativeCommands, codegenNativeComponent } from 'react-native';

// eslint-disable-next-line @typescript-eslint/ban-types

export const Commands = codegenNativeCommands({
  supportedCommands: ['selectDetent']
});
export default codegenNativeComponent('RNSModalScreen', {
  interfaceOnly: true
});
//# sourceMappingURL=ModalScreenNativeComponent.js.map