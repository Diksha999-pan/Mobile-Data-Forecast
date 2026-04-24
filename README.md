# Mobile Data Forecast

Mobile Data Forecast is a React-based web app that predicts how much mobile data a user may consume by the end of the billing cycle.

## Purpose

The goal of this app is to help users estimate their end-of-month data usage based on their current consumption and billing cycle progress.


## Tech Stack

- React
- CSS
- Framer Motion
- Chart.js
- react-chartjs-2

## For Installation -> npm install

## Run the App -> npm start

The app will run locally at:    http://localhost:3000


## Build for Production -> npm run build
## Example


## Formula Used

`Daily Usage = Total Used / Days Passed`

`Forecast = Daily Usage x Total Days in Month`

If a user has used `10 GB` in `15 days` and the billing cycle has `30 days`:

- Daily usage = 10 / 15 = 0.67 GB/day
- Forecast = `0.67 x 30 = 20 GB

## Features

- Card-based responsive UI
- Forecast calculation based on daily average
- Progress visualization for used vs projected remaining data
- Doughnut chart for forecast graph
- Auto alert notifications for high usage or savings trend
- Optional warning if forecast may exceed the entered plan



## Project Structure

src/
  components/
    DataForecast.js
    forecast/
      AlertToast.js
      ForecastChartCard.js
      forecastHelpers.js
      forecastModel.js
      InputCard.js
      InsightCard.js
      ProgressRow.js
      ResultCard.js
      StatusBanner.js
      UsageProgressCard.js
```


