//import { expect, request, test } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';
import { loadTestData } from '../utils/testData';
import { getRequest } from '../pages/RequestPageGet';
import { dataForPost } from '../utils/postData';
import { test, expect } from '../utils/fixtures'; 

test.describe.configure({ mode: 'parallel' });
const testRows = loadTestData();

for (const row of testRows) {
  const searchTerm = row.values.searchTerm?.trim();
  const url=row.values.url?.trim();
  console.log(url);
 //console.log(`Data row ${row.rowNumber} - ${searchTerm}`);
  if (!searchTerm) {
    throw new Error(`Data row ${row.rowNumber} must have a non-empty searchTerm`);
  }

  test(`Data row ${row.rowNumber} - ${searchTerm}-${url}`, async ({ searchPage }) => {

    console.log(`Data row ${row.rowNumber} - ${searchTerm}`);
   // const searchPage = new SearchPage(page);
    await searchPage.navigate(url);
    await searchPage.enterValue(searchTerm);
    await searchPage.findTheCountOFRow();
    await searchPage.clickfirstRow();
    await expect(searchPage.searchInput).toHaveValue(searchTerm);
  });


}

  test(`get API test`,async({request})=>
  
  {
    
     const requestPageGet= await new getRequest(request);
     const resuly=await requestPageGet.getTheResult("59");
     console.log(resuly);


  }
  
  
  );

  test(`post API test`,async({requestPage})=>
  
  {
    const payload:any=await dataForPost("test1","test2");
     
     //const requestPageGet= await new getRequest(request);
     await requestPage.postData(payload);



  }
  
  
  );