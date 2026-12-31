# Sujal Sharma - Portfolio Website

A modern, responsive portfolio website built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Mustard, navy and red palette with real project evidence
- **Responsive**: Mobile-first design that works on all devices
- **Fast Performance**: Built with Next.js for optimal performance
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Sections**:
  - Hero with an interactive map of the SheetWise cluster
  - CloudSync and SheetWise case studies, plus other repositories
  - Kiali and Grafana recordings
  - Skills, certifications, education, writing and contact

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **UI Library**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Archivo, self-hosted through Fontsource
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+
- npm or yarn

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/sujalsharmaa/portfolio.git
cd portfolio

# Install dependencies
npm install
# or
yarn install
```

### Development

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
npm run start
# or
yarn build
yarn start
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── sections/           # Page sections
│       ├── Hero.tsx
│       ├── Projects.tsx
│       ├── Observability.tsx
│       ├── Skills.tsx
│       ├── About.tsx
│       ├── Writing.tsx
│       └── Contact.tsx
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 📝 Customization

### Update Your Information

1. **Links and resume**: Edit `lib/site.ts`
2. **Page sections**: Edit the matching file in `components/sections/`
3. **Cluster map**: Edit the nodes and routes in `components/ClusterMap.tsx`
4. **Images and recordings**: Replace files in `public/media/`

## 🎨 Colors & Styling

The palette (mustard, navy and ribbon red) is defined under `colors` in `tailwind.config.js`.

## 📞 Contact

- **Email**: sujalsharma151@gmail.com
- **LinkedIn**: [linkedin.com/in/sujal-sharma-b441ba23b](https://www.linkedin.com/in/sujal-sharma-b441ba23b/)
- **GitHub**: [github.com/sujalsharmaa](https://github.com/sujalsharmaa)
- **Medium**: [medium.com/@sujalsharma151](https://medium.com/@sujalsharma151)

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Next.js documentation
- Tailwind CSS
- Lucide React Icons
