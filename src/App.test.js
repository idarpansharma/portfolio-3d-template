import { profile } from "./profile";
test("starter has editable portfolio data and a stable model path", () => {
  expect(profile.name).toBeTruthy();
  expect(Array.isArray(profile.projects)).toBe(true);
  expect(profile.modelPath).toBe("/model.glb");
  expect(profile.resumePath).toBe("/resume.pdf");
});
