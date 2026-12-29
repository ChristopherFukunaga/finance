import { Configuration, PlaidApi, PlaidEnvironments } from "plaid/legacy";

const configuration = new Configuration({
  basePath: PlaidEnvironments.sandbox,
  baseOptions: {
    headers: {
      "PLAID-CLIENT-ID": "6b32f71fb4f835000e862c71",
      "PLAID-SECRET": "5cf02716b03670a016ea658576b9e9",
    },
  },
});

const plaidClient = new PlaidApi(configuration);
var linkToken;
var accessToken;


function getLinkToken() {
    const request = {
        user: {
            client_user_id: "0",
            name: {
                givenName: "first",
                lastName: "last"
            }
        },
        client_name: "Personal Finance App",
        products: ["transactions"],
        transactions: {
            days_requested: 730
        },
        country_codes: ["US"],
        language: "en",
        redirect_uri: "https://localhost:8080/login",
        account_filters: {
            depository: {
            account_subtypes: ["checking", "savings"]
            },
            credit: {
            account_subtypes: ["credit card"]
            }
        }
    };

    plaidClient.linkTokenCreate(request)
    .then((response) => {
        linkToken = response.data.link_token;
    })
    .catch((error) => {
        console.log(error);
    });
}

function getAccessToken() {
    const request = {
        public_token: linkToken
    };

    plaidClient.itemPublicTokenExchange(request)
    .then((response) => {
        accessToken = response.data.accessToken;
    })
    .catch((error) => {
        console.log(error);
    });
}

function getItem() {
    const request = {
        access_token: accessToken
    }

    plaidClient.itemGet(request)
    .then((response) => {
        // requires implementation
    })
    .catch((error) => {
        console.log(error);
    })
}