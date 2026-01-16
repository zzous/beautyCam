# BeautyCam 배포 가이드

## 목차
1. [Android 배포](#android-배포)
2. [iOS 배포](#ios-배포)
3. [배포 전 체크리스트](#배포-전-체크리스트)
4. [CI/CD 자동화](#cicd-자동화)

## Android 배포

### 1. 릴리즈 키스토어 생성

프로덕션 배포를 위해서는 릴리즈 키스토어가 필요합니다:

```bash
cd android/app
keytool -genkeypair -v -storetype PKCS12 -keystore beautycam-release.keystore -alias beautycam-key -keyalg RSA -keysize 2048 -validity 10000
```

**중요**: 키스토어 파일과 비밀번호를 안전하게 보관하세요!

### 2. 키스토어 설정

#### `android/gradle.properties`에 추가:
```properties
BEAUTYCAM_UPLOAD_STORE_FILE=beautycam-release.keystore
BEAUTYCAM_UPLOAD_KEY_ALIAS=beautycam-key
BEAUTYCAM_UPLOAD_STORE_PASSWORD=your-store-password
BEAUTYCAM_UPLOAD_KEY_PASSWORD=your-key-password
```

**보안**: 실제 프로덕션에서는 환경 변수나 CI/CD 시크릿을 사용하세요.

#### `android/app/build.gradle` 수정:
```gradle
android {
    // ... 기존 설정 ...
    
    signingConfigs {
        debug {
            storeFile file('debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
        release {
            if (project.hasProperty('BEAUTYCAM_UPLOAD_STORE_FILE')) {
                storeFile file(BEAUTYCAM_UPLOAD_STORE_FILE)
                storePassword BEAUTYCAM_UPLOAD_STORE_PASSWORD
                keyAlias BEAUTYCAM_UPLOAD_KEY_ALIAS
                keyPassword BEAUTYCAM_UPLOAD_KEY_PASSWORD
            }
        }
    }
    
    buildTypes {
        debug {
            signingConfig signingConfigs.debug
        }
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
        }
    }
}
```

### 3. 버전 정보 업데이트

`android/app/build.gradle`에서 버전 정보 수정:
```gradle
defaultConfig {
    applicationId "com.beautycam"
    minSdkVersion rootProject.ext.minSdkVersion
    targetSdkVersion rootProject.ext.targetSdkVersion
    versionCode 2  // 배포할 때마다 증가
    versionName "1.0.1"  // 사용자에게 보이는 버전
}
```

### 4. AAB (Android App Bundle) 빌드

Google Play Store에 배포하려면 AAB 형식을 사용합니다:

```bash
cd android
./gradlew bundleRelease
```

빌드된 파일 위치: `android/app/build/outputs/bundle/release/app-release.aab`

### 5. APK 빌드 (직접 배포용)

직접 배포나 테스트용 APK:

```bash
cd android
./gradlew assembleRelease
```

빌드된 파일 위치: `android/app/build/outputs/apk/release/app-release.apk`

### 6. Google Play Console에 업로드

1. [Google Play Console](https://play.google.com/console) 접속
2. 앱 선택 또는 새 앱 생성
3. "프로덕션" → "새 버전 만들기"
4. AAB 파일 업로드
5. 출시 노트 작성
6. 검토 후 출시

## iOS 배포

### 1. Apple Developer 계정 설정

- [Apple Developer Program](https://developer.apple.com/programs/) 가입 필요 ($99/년)
- Xcode에서 Apple ID 로그인

### 2. Xcode 프로젝트 설정

```bash
cd ios
open BeautyCam.xcworkspace
```

#### 프로젝트 설정:
1. 프로젝트 선택 → "Signing & Capabilities"
2. Team 선택
3. Bundle Identifier 확인: `com.beautycam`
4. "Automatically manage signing" 체크

### 3. 버전 정보 업데이트

`ios/BeautyCam/Info.plist` 또는 Xcode에서:
- `CFBundleShortVersionString`: "1.0.1" (사용자 버전)
- `CFBundleVersion`: "2" (빌드 번호)

또는 `app.json`에서:
```json
{
  "name": "BeautyCam",
  "displayName": "BeautyCam",
  "version": "1.0.1",
  "ios": {
    "bundleIdentifier": "com.beautycam",
    "buildNumber": "2"
  }
}
```

### 4. Archive 빌드

#### Xcode에서:
1. Product → Scheme → Edit Scheme
2. "Run" → "Release" 선택
3. Product → Archive
4. Archive 완료 후 "Distribute App" 클릭
5. 배포 방법 선택:
   - **App Store Connect**: App Store 배포
   - **Ad Hoc**: 테스트 기기용
   - **Enterprise**: 기업 내부 배포
   - **Development**: 개발용

#### 명령줄에서:
```bash
cd ios
xcodebuild -workspace BeautyCam.xcworkspace \
  -scheme BeautyCam \
  -configuration Release \
  -archivePath build/BeautyCam.xcarchive \
  archive
```

### 5. App Store Connect에 업로드

#### Xcode Organizer에서:
1. Window → Organizer
2. Archive 선택 → "Distribute App"
3. "App Store Connect" 선택
4. 업로드 옵션 선택
5. 업로드 완료

#### 또는 `fastlane` 사용:
```bash
# fastlane 설치
sudo gem install fastlane

# fastlane 초기화
cd ios
fastlane init

# 배포
fastlane beta  # TestFlight
fastlane release  # App Store
```

### 6. App Store Connect에서 제출

1. [App Store Connect](https://appstoreconnect.apple.com) 접속
2. 앱 선택
3. "새 버전" 또는 "앱 정보" 수정
4. 스크린샷, 설명, 키워드 등 입력
5. "제출하여 검토" 클릭

## 배포 전 체크리스트

### 공통
- [ ] 모든 테스트 통과 (`npm test`)
- [ ] 린트 오류 없음 (`npm run lint`)
- [ ] 버전 번호 업데이트
- [ ] 앱 아이콘 및 스플래시 스크린 설정
- [ ] 권한 요청 메시지 확인
- [ ] 개인정보 처리방침 준비 (필요시)

### Android
- [ ] ProGuard 규칙 확인 (`android/app/proguard-rules.pro`)
- [ ] 키스토어 파일 안전하게 보관
- [ ] `minSdkVersion` 확인
- [ ] `targetSdkVersion` 최신 버전 확인
- [ ] Google Play Console 정책 준수 확인

### iOS
- [ ] Info.plist 권한 설명 추가
- [ ] App Store 가이드라인 준수
- [ ] 스크린샷 준비 (다양한 기기 크기)
- [ ] TestFlight 베타 테스트 완료
- [ ] Privacy Manifest 확인 (`PrivacyInfo.xcprivacy`)

## CI/CD 자동화

### GitHub Actions 예시

#### Android 자동 배포
`.github/workflows/android-release.yml`:
```yaml
name: Android Release

on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Setup Java
        uses: actions/setup-java@v3
        with:
          distribution: 'temurin'
          java-version: '17'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build AAB
        run: |
          cd android
          ./gradlew bundleRelease
        env:
          BEAUTYCAM_UPLOAD_STORE_FILE: ${{ secrets.KEYSTORE_FILE }}
          BEAUTYCAM_UPLOAD_STORE_PASSWORD: ${{ secrets.KEYSTORE_PASSWORD }}
          BEAUTYCAM_UPLOAD_KEY_ALIAS: ${{ secrets.KEY_ALIAS }}
          BEAUTYCAM_UPLOAD_KEY_PASSWORD: ${{ secrets.KEY_PASSWORD }}
      
      - name: Upload AAB
        uses: actions/upload-artifact@v3
        with:
          name: app-release
          path: android/app/build/outputs/bundle/release/app-release.aab
```

#### iOS 자동 배포
`.github/workflows/ios-release.yml`:
```yaml
name: iOS Release

on:
  push:
    tags:
      - 'v*'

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
      
      - name: Build and Archive
        run: |
          cd ios
          xcodebuild -workspace BeautyCam.xcworkspace \
            -scheme BeautyCam \
            -configuration Release \
            -archivePath build/BeautyCam.xcarchive \
            archive
      
      - name: Upload to App Store Connect
        uses: apple-actions/upload-testflight-build@v1
        with:
          app-path: 'ios/build/BeautyCam.xcarchive'
          issuer-id: ${{ secrets.APPSTORE_ISSUER_ID }}
          api-key-id: ${{ secrets.APPSTORE_API_KEY_ID }}
          api-private-key: ${{ secrets.APPSTORE_API_PRIVATE_KEY }}
```

### Fastlane 설정 (선택사항)

#### `ios/fastlane/Fastfile`:
```ruby
default_platform(:ios)

platform :ios do
  desc "Build and upload to TestFlight"
  lane :beta do
    build_app(
      workspace: "BeautyCam.xcworkspace",
      scheme: "BeautyCam",
      export_method: "app-store"
    )
    upload_to_testflight
  end

  desc "Build and upload to App Store"
  lane :release do
    build_app(
      workspace: "BeautyCam.xcworkspace",
      scheme: "BeautyCam",
      export_method: "app-store"
    )
    upload_to_app_store
  end
end
```

## 버전 관리 전략

### Semantic Versioning
- **MAJOR**: 호환되지 않는 API 변경
- **MINOR**: 하위 호환 기능 추가
- **PATCH**: 버그 수정

예: `1.0.0` → `1.0.1` (패치) → `1.1.0` (마이너) → `2.0.0` (메이저)

### Git 태그 사용
```bash
# 버전 태그 생성
git tag -a v1.0.1 -m "Release version 1.0.1"
git push origin v1.0.1
```

## 문제 해결

### Android
- **빌드 실패**: `./gradlew clean` 후 재시도
- **키스토어 오류**: 키스토어 경로 및 비밀번호 확인
- **ProGuard 오류**: `proguard-rules.pro`에 규칙 추가

### iOS
- **서명 오류**: Xcode에서 서명 설정 확인
- **Archive 실패**: `pod install` 재실행
- **업로드 실패**: App Store Connect API 키 확인

## 추가 리소스

- [React Native 배포 문서](https://reactnative.dev/docs/signed-apk-android)
- [Google Play Console 가이드](https://support.google.com/googleplay/android-developer)
- [App Store Connect 가이드](https://developer.apple.com/app-store-connect/)
- [Fastlane 문서](https://docs.fastlane.tools/)

