
export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  rating: number;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

export interface Location {
  id: string;
  name: string;
  description: string;
  image: string;
  tag: string;
}


export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Mực Rim Me Cẩm Lệ',
    description: 'Vị chua ngọt, cay nồng đặc trưng, mực giòn dai thượng hạng.',
    price: '85.000đ - 150.000đ',
    image: 'https://images.unsplash.com/photo-1599481238505-b8b0537a3f77?auto=format&fit=crop&w=600&q=80',
    rating: 5
  },
  {
    id: '2',
    name: 'Chả Bò Đà Nẵng',
    description: 'Chả bò loại 1, không hàn xén, thơm mùi tiêu sọ và tỏi Lý Sơn.',
    price: '320.000đ/kg',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
    rating: 4.8
  },
  {
    id: '3',
    name: 'Bánh Khô Mè Cẩm Lệ',
    description: 'Đặc sản tiến vua, giòn tan, ngọt thanh vị mía đường.',
    price: '45.000đ/hộp',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80',
    rating: 4.9
  },
  {
    id: '4',
    name: 'Ghẹ Rim Cay',
    description: 'Ghẹ sữa rim mắm tỏi, món nhắm chill cùng bia lạnh.',
    price: '70.000đ - 120.000đ',
    image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=600&q=80',
    rating: 4.7
  }
];

export const BLOGS: Blog[] = [
  {
    id: '1',
    title: 'Top 5 địa điểm ngắm hoàng hôn chill nhất Đà Nẵng',
    excerpt: 'Khám phá những góc nhỏ ít người biết để tận hưởng trọn vẹn vẻ đẹp biển Mỹ Khê...',
    image: 'https://images.unsplash.com/photo-1559592413-7ece759cae26?auto=format&fit=crop&w=800&q=80',
    date: '12/10/2025',
    category: 'Cẩm nang'
  },
  {
    id: '2',
    title: 'Review Mực Rim Me Cẩm Lệ: Vị thật, chất thật',
    excerpt: 'Hành trình tìm về làng nghề Cẩm Lệ để tìm lại hương vị mực rim truyền thống...',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&w=800&q=80',
    date: '08/10/2025',
    category: 'Ẩm thực'
  },
  {
    id: '3',
    title: 'Một ngày làm người dân chài tại bán đảo Sơn Trà',
    excerpt: 'Trải nghiệm đón bình minh và kéo lưới cùng ngư dân địa phương...',
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
    date: '05/10/2025',
    category: 'Văn hóa'
  }
];

export const LOCATIONS: Location[] = [
  {
    id: '1',
    name: 'Chợ Hàn Đà Nẵng',
    description: 'Thiên đường quà lưu niệm và đặc sản ngay trung tâm thành phố.',
    image: 'https://images.unsplash.com/photo-1512132411229-c30391241dd8?auto=format&fit=crop&w=600&q=80',
    tag: 'Mua sắm'
  },
  {
    id: '2',
    name: 'Bán đảo Sơn Trà',
    description: 'Cung đường biển đẹp nhất Việt Nam với nhiều góc check-in cực chill.',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
    tag: 'Check-in'
  },
  {
    id: '3',
    name: 'Bãi biển Mỹ Khê',
    description: 'Top 6 bãi biển đẹp nhất hành tinh, nơi lý tưởng để chill mỗi chiều.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    tag: 'Thư giãn'
  },
  {
    id: '4',
    name: 'Chợ đêm Helio',
    description: 'Địa điểm ăn uống, giải trí sôi động nhất về đêm dành cho giới trẻ.',
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=600&q=80',
    tag: 'Ăn uống'
  }
];
