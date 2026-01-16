# BeautyCam 테스트 가이드

## 목차
1. [단위 테스트 (Jest)](#단위-테스트-jest)
2. [컴포넌트 테스트](#컴포넌트-테스트)
3. [통합 테스트](#통합-테스트)
4. [E2E 테스트](#e2e-테스트)
5. [테스트 실행](#테스트-실행)

## 단위 테스트 (Jest)

### 현재 설정
프로젝트는 이미 Jest가 설정되어 있습니다 (`jest.config.js`).

### 테스트 작성 예시

#### 유틸리티 함수 테스트
`src/utils/filterEffects.ts`의 함수들을 테스트합니다:

```typescript
// __tests__/utils/filterEffects.test.ts
import { applyBeautyFilter, applyColorFilter } from '../src/utils/filterEffects';

describe('filterEffects', () => {
  describe('applyBeautyFilter', () => {
    it('should apply beauty filter with correct intensity', () => {
      const result = applyBeautyFilter(0.5);
      expect(result).toBeDefined();
      // 실제 구현에 맞게 테스트 작성
    });
  });

  describe('applyColorFilter', () => {
    it('should apply color filter correctly', () => {
      const result = applyColorFilter('vintage');
      expect(result).toBeDefined();
    });
  });
});
```

#### 커스텀 훅 테스트
`src/hooks/useFilters.ts` 테스트:

```typescript
// __tests__/hooks/useFilters.test.ts
import { renderHook, act } from '@testing-library/react-hooks';
import { useFilters } from '../src/hooks/useFilters';

describe('useFilters', () => {
  it('should initialize with default filter', () => {
    const { result } = renderHook(() => useFilters());
    expect(result.current.currentFilter).toBeDefined();
  });

  it('should change filter correctly', () => {
    const { result } = renderHook(() => useFilters());
    
    act(() => {
      result.current.setFilter('vintage');
    });
    
    expect(result.current.currentFilter).toBe('vintage');
  });
});
```

## 컴포넌트 테스트

### React Native 컴포넌트 테스트
`@testing-library/react-native`를 사용합니다:

```bash
npm install --save-dev @testing-library/react-native @testing-library/react-hooks
```

#### 예시: FilterSelector 컴포넌트 테스트
```typescript
// __tests__/components/FilterSelector.test.tsx
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import FilterSelector from '../src/components/FilterSelector/FilterSelector';

describe('FilterSelector', () => {
  it('should render filter options', () => {
    const { getByText } = render(<FilterSelector />);
    expect(getByText('Vintage')).toBeDefined();
  });

  it('should call onFilterChange when filter is selected', () => {
    const mockOnFilterChange = jest.fn();
    const { getByText } = render(
      <FilterSelector onFilterChange={mockOnFilterChange} />
    );
    
    fireEvent.press(getByText('Vintage'));
    expect(mockOnFilterChange).toHaveBeenCalledWith('vintage');
  });
});
```

## 통합 테스트

### 카메라 화면 통합 테스트
```typescript
// __tests__/screens/CameraScreen.test.tsx
import React from 'react';
import { render } from '@testing-library/react-native';
import CameraScreen from '../src/screens/CameraScreen';

// react-native-vision-camera 모킹
jest.mock('react-native-vision-camera', () => ({
  Camera: () => 'Camera',
  useCameraDevice: () => ({ id: 'back' }),
  useFrameProcessor: () => jest.fn(),
}));

describe('CameraScreen', () => {
  it('should render camera screen correctly', () => {
    const { getByTestId } = render(<CameraScreen />);
    // 테스트 ID를 컴포넌트에 추가해야 함
  });
});
```

## E2E 테스트

### Detox 설정 (권장)

#### 1. Detox 설치
```bash
npm install --save-dev detox
npm install --save-dev jest-circus
```

#### 2. Detox 설정 파일 생성
`.detoxrc.js`:
```javascript
module.exports = {
  testRunner: {
    args: {
      '$0': 'jest',
      config: 'e2e/jest.config.js'
    },
    jest: {
      setupTimeout: 120000
    }
  },
  apps: {
    'ios.debug': {
      type: 'ios.app',
      binaryPath: 'ios/build/Build/Products/Debug-iphonesimulator/BeautyCam.app',
      build: 'xcodebuild -workspace ios/BeautyCam.xcworkspace -scheme BeautyCam -configuration Debug -sdk iphonesimulator -derivedDataPath ios/build'
    },
    'android.debug': {
      type: 'android.apk',
      binaryPath: 'android/app/build/outputs/apk/debug/app-debug.apk',
      build: 'cd android && ./gradlew assembleDebug assembleAndroidTest -DtestBuildType=debug',
      reversePorts: [8081]
    }
  },
  devices: {
    simulator: {
      type: 'ios.simulator',
      device: {
        type: 'iPhone 14 Pro'
      }
    },
    emulator: {
      type: 'android.emulator',
      device: {
        avdName: 'Pixel_4_API_30'
      }
    }
  },
  configurations: {
    'ios.sim.debug': {
      device: 'simulator',
      app: 'ios.debug'
    },
    'android.emu.debug': {
      device: 'emulator',
      app: 'android.debug'
    }
  }
};
```

#### 3. E2E 테스트 작성
`e2e/firstTest.e2e.js`:
```javascript
describe('BeautyCam E2E', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should show camera screen', async () => {
    await expect(element(by.id('camera-screen'))).toBeVisible();
  });

  it('should allow filter selection', async () => {
    await element(by.id('filter-selector')).tap();
    await expect(element(by.text('Vintage'))).toBeVisible();
  });
});
```

## 테스트 실행

### 단위 테스트 실행
```bash
# 모든 테스트 실행
npm test

# Watch 모드로 실행
npm test -- --watch

# 커버리지 포함
npm test -- --coverage

# 특정 파일만 테스트
npm test -- FilterSelector.test.tsx
```

### E2E 테스트 실행
```bash
# iOS
detox build --configuration ios.sim.debug
detox test --configuration ios.sim.debug

# Android
detox build --configuration android.emu.debug
detox test --configuration android.emu.debug
```

## 테스트 커버리지 목표

- **단위 테스트**: 80% 이상
- **컴포넌트 테스트**: 주요 컴포넌트 100%
- **통합 테스트**: 핵심 플로우 100%
- **E2E 테스트**: 주요 사용자 시나리오

## CI/CD 통합

### GitHub Actions 예시
`.github/workflows/test.yml`:
```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm install
      - run: npm test -- --coverage
      - run: npm run lint
```

## 모킹 가이드

### 네이티브 모듈 모킹
```typescript
// __mocks__/react-native-vision-camera.ts
export const Camera = 'Camera';
export const useCameraDevice = jest.fn(() => ({ id: 'back' }));
export const useFrameProcessor = jest.fn(() => jest.fn());
```

### 파일 시스템 모킹
```typescript
jest.mock('react-native-fs', () => ({
  writeFile: jest.fn(),
  readFile: jest.fn(),
  unlink: jest.fn(),
}));
```

## 테스트 모범 사례

1. **AAA 패턴 사용**: Arrange, Act, Assert
2. **명확한 테스트 이름**: "should [기대 동작] when [조건]"
3. **독립적인 테스트**: 각 테스트는 독립적으로 실행 가능해야 함
4. **모킹 최소화**: 필요한 경우에만 모킹 사용
5. **실제 사용 시나리오 테스트**: 사용자가 실제로 하는 동작을 테스트

