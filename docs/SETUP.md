# BeautyCam 프로젝트 설정 가이드

## 📋 사전 요구사항

- Node.js >= 20
- npm 또는 yarn
- React Native 개발 환경 설정 완료
- Android Studio (Android 개발용)
- Xcode (iOS 개발용, macOS만)

## 🚀 설치 단계

### 1. 의존성 설치

```bash
cd BeautyCam
npm install
# 또는
yarn install
```

### 2. iOS 설정 (macOS만)

```bash
cd ios
pod install
cd ..
```

### 3. Metro Bundler 시작

```bash
npm start
# 또는
yarn start
```

### 4. 앱 실행

#### Android
```bash
npm run android
# 또는
yarn android
```

#### iOS (macOS만)
```bash
npm run ios
# 또는
yarn ios
```

> **Windows 사용자**: Windows에서는 직접 iOS 개발이 불가능합니다. 아래 [Windows에서 iOS 개발하기](#windows에서-ios-개발하기) 섹션을 참고하세요.

## 💻 Windows에서 iOS 개발하기

Windows에서는 Apple의 라이선스 정책으로 인해 직접적으로 Xcode를 설치할 수 없습니다. 다음 방법들을 사용할 수 있습니다:

### 방법 1: 클라우드 macOS 서비스 (권장)

클라우드에서 macOS 인스턴스를 임대하여 사용하는 방법입니다.

#### 추천 서비스:
- **MacStadium**: https://www.macstadium.com/
- **MacinCloud**: https://www.macincloud.com/
- **AWS EC2 Mac**: https://aws.amazon.com/ec2/instance-types/mac/

#### 사용 방법:
1. 서비스에 가입하고 macOS 인스턴스 생성
2. 원격 데스크톱으로 macOS 접속
3. Xcode 및 개발 도구 설치
4. 프로젝트를 클라우드 인스턴스로 복사하거나 Git으로 클론

### 방법 2: CI/CD를 통한 빌드

GitHub Actions, GitLab CI, 또는 다른 CI/CD 서비스를 사용하여 자동으로 iOS 빌드를 수행합니다.

#### GitHub Actions 예시:
`.github/workflows/ios-build.yml` 파일 생성:
```yaml
name: iOS Build

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: |
          npm install
          cd ios && pod install
      
      - name: Build iOS
        run: |
          cd ios
          xcodebuild -workspace BeautyCam.xcworkspace \
            -scheme BeautyCam \
            -configuration Debug \
            -sdk iphonesimulator \
            -derivedDataPath build
```

이 방법으로 코드를 푸시하면 자동으로 iOS 빌드가 수행됩니다.

### 방법 3: 로컬 macOS 가상머신 (비권장)

> ⚠️ **주의**: Apple의 라이선스 정책상 macOS를 가상머신에서 실행하는 것은 비공식적이며, 성능 문제와 법적 이슈가 있을 수 있습니다.

#### 요구사항:
- VMware 또는 VirtualBox
- macOS 설치 이미지 (불법 다운로드 금지)
- 충분한 하드웨어 리소스 (최소 8GB RAM, 50GB 디스크)

#### 제한사항:
- Apple의 EULA 위반 가능성
- 성능 저하
- Xcode 실행이 불안정할 수 있음
- 공식 지원 없음

### 방법 4: 원격 macOS 접속

팀원이나 친구의 macOS 머신에 원격으로 접속하여 개발하는 방법입니다.

#### 도구:
- **TeamViewer**: https://www.teamviewer.com/
- **AnyDesk**: https://anydesk.com/
- **Chrome Remote Desktop**: https://remotedesktop.google.com/
- **SSH + VNC**: 터미널 기반 접속

### 방법 5: Expo Go 사용 (제한적)

만약 프로젝트를 Expo로 마이그레이션할 수 있다면, Expo Go 앱을 사용하여 iOS 시뮬레이터 없이도 테스트할 수 있습니다.

하지만 현재 프로젝트는 네이티브 모듈을 많이 사용하므로 Expo로 전환하기 어려울 수 있습니다.

### 추천 워크플로우 (Windows 개발자)

1. **일반 개발**: Windows에서 Android 개발 및 JavaScript/TypeScript 코드 작성
2. **iOS 빌드**: GitHub Actions를 통한 자동 빌드 또는 클라우드 macOS 서비스 사용
3. **테스트**: TestFlight를 통한 베타 테스트 또는 실제 iOS 기기에서 테스트

### Windows에서 iOS 개발 시 주의사항

- ✅ **가능한 것**: JavaScript/TypeScript 코드 작성, Android 개발, Git 작업
- ❌ **불가능한 것**: Xcode 직접 실행, iOS 시뮬레이터 실행, `pod install` 직접 실행
- ⚠️ **주의**: `ios` 폴더의 네이티브 코드 수정 시 macOS 환경에서 테스트 필요

### 대안: React Native CLI 대신 Expo 사용 고려

향후 프로젝트에서는 Expo를 사용하면 Windows에서도 더 쉽게 iOS 개발이 가능합니다:
- Expo Go 앱으로 즉시 테스트
- EAS Build를 통한 클라우드 빌드
- 더 간단한 설정

## 📦 주요 라이브러리

프로젝트에 포함된 주요 라이브러리:

- **react-native-vision-camera**: 카메라 접근 및 제어
- **@react-native-ml-kit/face-detection**: 얼굴 인식
- **react-native-reanimated**: 고성능 애니메이션
- **react-native-svg**: SVG 그래픽
- **react-native-fs**: 파일 시스템 접근
- **@react-native-community/cameraroll**: 갤러리 접근
- **react-native-share**: 공유 기능

## ⚠️ 주의사항

### Android

1. **최소 SDK 버전**: Android 5.0 (API 21) 이상
2. **권한**: 카메라 및 저장소 권한이 자동으로 요청됩니다
3. **ML Kit**: Google Play Services가 필요합니다

### iOS

1. **최소 버전**: iOS 13.0 이상
2. **권한**: 카메라 및 사진 라이브러리 권한이 Info.plist에 설정되어 있습니다
3. **CocoaPods**: `pod install`을 반드시 실행해야 합니다

## 🔧 문제 해결

### Android 빌드 오류

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS 빌드 오류

```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Metro Bundler 캐시 문제

```bash
npm start -- --reset-cache
# 또는
yarn start --reset-cache
```

## 📝 다음 단계

1. **ML Kit 얼굴 인식 구현**: `src/hooks/useFaceDetection.ts`에서 실제 얼굴 인식 로직 구현
2. **필터 효과 적용**: 실제 이미지 처리 로직 추가
3. **스티커 이미지 추가**: `assets/filters/` 폴더에 스티커 이미지 추가
4. **성능 최적화**: 프레임 처리 최적화

## 🎯 개발 팁

- 개발 중에는 `console.log`를 사용하여 디버깅하세요
- React Native Debugger를 사용하면 더 편리합니다
- 성능 문제가 있다면 `react-native-reanimated`의 worklet을 확인하세요

