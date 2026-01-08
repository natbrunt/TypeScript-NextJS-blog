export interface Article {
  _id: string;
  title: string;
  description: string;
  image: string;
  content: string;
  preview: string;
}


export const articles: Article[] = [  {
    _id: "67b72e6821ccc252f58f2d43",
    title: "MongoDb and ExpressJS server from scratch on Windows",
    description: "Windows 10, Windows 11",
    image: "images/mongo-article-img.jpg",
    content: `# Introduction
Hi web devs!  

This tutorial is intended for a beginner who wants to get a MERN server up and running from scratch on Windows. The MongoDB website also has a useful ai chatbot for any specific questions regarding the Windows CL commands for MONGOSH and *mongod* as a Windows service.

## Prerequisites

*not required*
- Postman installation and knowledge of
\`Download link => https://www.postman.com/downloads/\`
- Git Bash installation and knowledge of
\`https://git-scm.com/downloads\`

**Installation of MongoDB as a service**

1) Download the installer (.msi) => \`https://www.mongodb.com/try/download/community\`
  1) Run the .msi
     - Next, next, next all the way to finish
   1) Just use the default location
      - By default the .msi will install MongoDB Compass and install as a Windows Service (and run)
   1) At the end make sure to approve as Administator on Windows
      - The MongoDB Compass installation can hang for some time if you don't approve as Administrator
      - If for some reason MongoDB Compass doesn't install here is the link
  \`https://www.mongodb.com/products/tools/compass\`
   1) Once complete, Compass will launch and click the connect button, to ensure everything is running
   1) *MongoDb (Database)* should run as a windows service upon successful instalation. 
      - On windows type Services in the search bar to see if it is running
1) Upon a successful connect, all collections will be displayed. This is all for now.

### Common MongoDb Compass bugs
- Ensure your process.env.MONGO string looks like \`mongodb://127.0.0.1:27017/\`
- It is common that connection is refused when using \`mongodb://localhost:27017/\`
- This is referred to as **forcing IPv4**.

# Tutorial
1) \`$ mkdir server\`

3) \`$ cd server && npm init -y\`
   This command will automitically generate a package.json for us which points to index.js by default

4) \`$ npm i mongoose express cors\`
   This command will install mongoose and express, which is our database and cors for additional debugging purposes

5) \`$ touch routes.js model.js index.js controller\`
   This command will create empty files with the proper naming conventions for our app

6)  A quick ChatGPT for setting up these routes with Mongoose and Express should get you started.

8) To launch the server:
   \`$ node index.js\`
   or
   \`$ nodemon\`
   You should see 'connected to the db'`,
    preview: `Hi web devs!  

This tutorial is intended for a beginner who wants to get a MERN server up and running from scratch on Windows. The MongoDB website also has a useful ai chatbot for any specific questions regarding the Windows CL commands for MONGOSH and *mongod* as a Windows service.`
  },
  {
    _id: "67b8bae9d74a507698bbeb6d",
    title: "How to Deliver Food like a Pro in 2025",
    description: "Delivery applications like Glovo, Uber, GrubHub, Deliveroo",
    image: "images/food-delivery-article-img.webp",
    content: `## Walkthrough on setting up
Made as a guide to help those wondering how to get started and start earning.

## The general idea
Get your paperwork in order. Depending on your country of residence, there are different legal structures available for working autonomously, and in most cases you will need valid residency documentation. Once your paperwork is complete, it is advisable to consult a tax professional. Reach out to both private tax attorneys and professional associations; initial contact by email is usually sufficient, and comparing options can help reduce ongoing costs.

Next, consider your transportation. In Europe and other densely populated metropolitan areas, it is often possible to start with a relatively low investment, such as a bicycle or scooter, before upgrading to a more advanced vehicle if needed.

After that, apply to food delivery platforms such as Uber Eats or Grubhub. Working with multiple platforms can increase flexibility and earnings, although in some regions it may be more advantageous to operate under a formal contract, depending on local demand. Once approved—typically a straightforward process if you apply within your city or country—begin working and carefully track all business-related expenses. These should be submitted to your tax professional on a quarterly and annual basis to remain compliant.

This guide outlines a practical approach to getting started in food delivery while keeping the activity organized and financially sustainable.`,
    preview: `Made as a guide to help those wondering how to get started and start earning.`
  },
  {
    _id: "67c18973db4e5fecc15594c4",
    title: "Python for Data Analysis",
    description: "Start up tutorial for using Python with modules like yfinance and matplotlib",
    image: "images/python-article-image.jpg",
    content: `## Installation
1) Finding the .msi or .exe
\`https://www.python.org/downloads/windows/\`
2) Verify with 
\`python --version\`
or 
\`python3 --version\`
3) Create a new folder for your project and make a virtual environment to handle dependencies.  This is necessary for using data visualizers like *matplotlib and yfinance*.  We are going to analyze the stock market.
\`python -m venv myenv\`
4) A command you'll always use to activate your environment is
\`source myenv/bin/activate\`
Sometimes this command can differ, you just need to locate the activate file and execute source on this.
5) When creating a python file we store it in the same directory as the myenv/ folder.
\`\`\`
my_project/
│── myenv/               # Virtual environment (don't modify this)
│── stock_analysis.py    # Your Python script
│── data/                # (Optional) Store CSV or JSON data here
│── notebooks/           # (Optional) Jupyter Notebooks
\`\`\`
6) We can install our dependencies with 
\`pip install <your-dependency>\`

6) And finally we can run our files with 
\`python stock_analysis.py\`

Good luck devs!`,
    preview: `Create a new folder for your project and make a virtual environment to handle dependencies.  This is necessary for using data visualizers like *matplotlib and yfinance*.  We are going to analyze the stock market.`
  }
];
