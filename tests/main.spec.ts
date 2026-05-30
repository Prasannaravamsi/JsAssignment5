import { test } from "@playwright/test"
import { verifyNotification, Notification, ToastNotification, BannerNotification } from "../Page/Notifications"
import { LoginPage } from "../Page/LoginPage"
import { AdminEventsPage } from "../Page/AdminEventsPage"
test("Main test", async ({ page }) => {
  const loginpage: LoginPage = new LoginPage(page)
  await loginpage.navigate()
  await loginpage.login()
  const admineventObj: AdminEventsPage = new AdminEventsPage(page)
  await admineventObj.navigate()
  await admineventObj.addEventClick()
  const banner:Notification = new BannerNotification(page)
  await verifyNotification(banner, "You can add up to 6 events. Once the limit is reached, your oldest event is automatically replaced when you add a new one.")
  // await admineventObj.navigate()
  await admineventObj.CreateEvent()
  const toast :Notification = new ToastNotification(page)
  await verifyNotification(toast, "Event created!")
  await admineventObj.navigate()
  await admineventObj.deleteFirstEvent()
  await admineventObj.navigate()
  const countTwo: number = await admineventObj.getCardCount()
  console.log(countTwo)

})