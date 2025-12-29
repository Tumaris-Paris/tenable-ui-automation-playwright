import {test as baseTest} from '@playwright/test'; 
import HomePage from '../pages/homePage';
import CareersPage from '../pages/careersPage';
import CareersSearchPage from '../pages/careersSearchPage';


const test = baseTest.extend<{
    homePage : HomePage; 
    careersPage : CareersPage;
    careersSearchPage : CareersSearchPage;
}>({
    homePage: async ({ page, context },use) => {
        await use(new HomePage(page, context)); 
    },

    careersPage: async ({ page, context },use) => {
        await use(new CareersPage(page, context)); 
    }, 

    careersSearchPage: async ({ page, context },use) => {
        await use(new CareersSearchPage(page, context)); 
    },

})
export default test; 