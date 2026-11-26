# TeachMeMore — Development Guide

## Prerequisites
- .NET 10 SDK (`10.0.401` or compatible)
- Node.js 22+ and npm

## Build Frontend Assets (Tailwind CSS + React Island Bundle)
```bash
cd react-app
npm install
npm run build:all
```

## Build & Run .NET Solution
```bash
dotnet restore
dotnet build TeachMeMore.sln
dotnet test TeachMeMore.sln
dotnet run --project src/TeachMeMore.Web/TeachMeMore.Web.csproj
```

## Watch Mode During Development
- Tailwind CSS watch: `npm --prefix react-app run css:watch`
- React bundle watch: `npm --prefix react-app run dev`
- Blazor Web App: `dotnet watch --project src/TeachMeMore.Web/TeachMeMore.Web.csproj`
