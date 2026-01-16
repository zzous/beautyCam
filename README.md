# BeautyCam - Face Filter Camera App

Snow 앱과 유사한 얼굴 필터 및 뷰티 효과를 제공하는 React Native 앱입니다.

## 주요 기능

- 📸 실시간 카메라 프리뷰
- 👤 얼굴 인식 및 추적
- ✨ 뷰티 필터 (피부 보정, 눈/입술 강조)
- 🎭 AR 스티커 (고양이 귀, 안경, 왕관 등)
- 🎨 이펙트 필터 (빈티지, 따뜻한, 시원한)
- 💾 사진 저장 및 공유

## 기술 스택

- React Native 0.83.1
- TypeScript
- react-native-vision-camera (카메라)
- @react-native-ml-kit/face-detection (얼굴 인식)
- react-native-reanimated (애니메이션)
- react-native-svg (그래픽)

## 설치 및 실행

### 1. 의존성 설치

```bash
cd BeautyCam
npm install
# 또는
yarn install
```

### 2. iOS 설정

```bash
cd ios
pod install
cd ..
```

### 3. Android 설정

Android는 추가 설정이 필요 없습니다 (자동 설정됨).

### 4. 앱 실행

#### iOS
```bash
npm run ios
# 또는
yarn ios
```

#### Android
```bash
npm run android
# 또는
yarn android
```

## 프로젝트 구조

```
BeautyCam/
├── src/
│   ├── components/        # 재사용 가능한 컴포넌트
│   │   ├── Camera/        # 카메라 관련 컴포넌트
│   │   ├── FilterSelector/ # 필터 선택 UI
│   │   └── BeautySlider/  # 뷰티 효과 슬라이더
│   ├── hooks/             # 커스텀 훅
│   │   ├── useCamera.ts
│   │   ├── useFaceDetection.ts
│   │   └── useFilters.ts
│   ├── screens/           # 화면 컴포넌트
│   │   └── CameraScreen.tsx
│   ├── utils/             # 유틸리티 함수
│   │   ├── filterEffects.ts
│   │   └── imageProcessing.ts
│   ├── types/             # TypeScript 타입 정의
│   └── constants/         # 상수
│       └── filters.ts
└── App.tsx
```

## 개발 단계

### ✅ 완료된 기능
- 프로젝트 구조 설정
- 기본 카메라 화면
- 필터 선택 UI
- 뷰티 슬라이더 컴포넌트

### 🚧 진행 중 / TODO
- [ ] ML Kit 얼굴 인식 실제 구현
- [ ] 필터 효과 실제 적용
- [ ] AR 스티커 이미지 추가 및 위치 계산
- [ ] 뷰티 효과 실제 적용
- [ ] 사진 저장 기능 테스트
- [ ] 성능 최적화

## 문서

- [테스트 가이드](./docs/TESTING.md) - 단위 테스트, 컴포넌트 테스트, E2E 테스트 방법
- [배포 가이드](./docs/DEPLOYMENT.md) - Android 및 iOS 앱 배포 방법

## 주의사항

1. **카메라 권한**: 앱 실행 시 카메라 권한이 필요합니다.
2. **ML Kit 설정**: Android와 iOS에서 ML Kit 설정이 필요할 수 있습니다.
3. **성능**: 얼굴 인식은 실시간으로 처리되므로 성능 최적화가 중요합니다.

## 라이선스

MIT
