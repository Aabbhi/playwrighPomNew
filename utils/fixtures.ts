import { getRequest } from "../pages/RequestPageGet"
import { test as base, expect } from '@playwright/test';
import { SearchPage } from "../pages/SearchPage";


type myFixtures=
{
    requestPage:getRequest;
    searchPage:SearchPage;

};

export const test= base.extend<myFixtures>(
{

 requestPage: async ({ request }, use) => {
    const requestPageInstance  = new getRequest(request);
    await use(requestPageInstance ); // This passes the instance to your test blocks
  },
 
  searchPage:async({page},use)=>
  {

    const searchPageInstance=new SearchPage(page);

    await use(searchPageInstance);
  }

}
);

export {expect} from '@playwright/test'
