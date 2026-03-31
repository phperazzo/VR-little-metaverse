import 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'a-scene': any;
      'a-entity': any;
      'a-sphere': any;
      'a-cylinder': any;
      'a-plane': any;
      'a-sky': any;
      'a-text': any;
      'a-assets': any;
      'a-asset-item': any;
      'a-camera': any;
      'a-cursor': any;
    }
  }
}
