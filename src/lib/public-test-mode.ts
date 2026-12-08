export const PUBLIC_TEST_USER_ID = "00000000-0000-4000-8000-000000000001";
export const PUBLIC_TEST_EMAIL = "guest@familycare.test";

// 운영과 개발 모두 명시한 경우에만 공개 데모를 사용합니다.
export function isPublicTestMode(): boolean {
  return process.env.PUBLIC_TEST_MODE === "on";
}
