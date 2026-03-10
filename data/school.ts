import { BookOpen, FlaskConical, Trophy, Palette } from 'lucide-react'
export const schoolInfo = {
  name: 'Blooming International School',
  tagline: 'A Better Future Starts Here',
  description:
    'At Blooming, we nurture the will, provide skill and drill the students for the best end results of the kids. Blooming International School is recognized as one of the good schools because it is a place where children learn enough worthwhile things to make a strong start in life, where a foundation is laid that supports later learning, and where children develop the desire to learn more.',
  logo: '🎓',
  logoUrl: 'https://bloominginternationalschool.com/frontend/bootstrap/logo.png',
  phone: '+91 9529423552 / 8329967596',
  email: 'bloominginternationalschool@gmail.com',
  alternateEmail: 'biscoordinator7@gmail.com',
  address: 'Near Hotel Maval Gate, Sainagar, Gahunje, Pune-412101',
  founded: 2018,
  principal: 'Mrs. Vijila Rajkumar MA, M.Phil, B.Ed',
  principalMessage:
    'It is rightly said that “Quality is never an accident; it is always the result of intelligent effort.” Blooming International School believes in providing good quality education to all the students and wants each of our students to leave school with the values of respect, cooperation, persistence and striving for excellence underpinning all that they do.',
  website: 'www.bloominginternationalschool.com',
}

export const navigation = [
  { 
    label: 'Home', 
    href: '/',
    subMenu: null
  },
  { 
    label: 'About Us', 
    href: '/about',
    subMenu: [
      { label: 'Overview', href: '/about#overview' },
      { label: 'Why Blooming International School', href: '/about#why-blooming' },
      { label: 'Vision & Mission', href: '/about#vision' },
      { label: "Director's Desk", href: '/about#director-desk' },
      { label: "Principal's Desk", href: '/about#principal' },
      { label: 'Management Desk', href: '/about#management' },
      { label: 'Teaching Staff', href: '/about#teaching-staff' },
      { label: 'Non-Teaching Staff', href: '/about#non-teaching-staff' },
    ]
  },
  { 
    label: 'Curriculum', 
    href: '/academics',
    subMenu: [
      { label: 'Curriculum Overview', href: '/academics#curriculum' },
      { label: 'Pre-Primary School', href: '/academics#pre-primary' },
      { label: 'Primary School', href: '/academics#primary' },
      { label: 'Middle School', href: '/academics#middle-school' },
      { label: 'High School', href: '/academics#secondary' },
      { label: 'Assessment', href: '/academics#assessment' },
      { label: 'Academic Calendar', href: '/academics#calendar' },
    ]
  },
  { 
    label: 'Student Life', 
    href: '/student-life',
    subMenu: [
      { label: 'Co-Curricular Activities', href: '/student-life#activities' },
      { label: 'Sports', href: '/student-life#sports' },
      { label: 'School Houses', href: '/student-life#houses' },
      { label: 'Annual Events', href: '/student-life#functions' },
    ]
  },
  { 
    label: 'Gallery', 
    href: '/gallery',
    subMenu: [
      { label: 'Photo Gallery', href: '/gallery#photos' },
      { label: 'Video Gallery', href: '/gallery#videos' },
    ]
  },
  { 
    label: 'Events', 
    href: '/events',
    subMenu: [
      { label: 'Imminent Events', href: '/events#imminent' },
      { label: 'News', href: '/events#news' },
      { label: 'Important Notifications', href: '/events#notifications' },
      { label: 'Sports', href: '/events#sports' },
    ]
  },
  { 
    label: 'Mandatory Disclosure', 
    href: '/disclosure',
    subMenu: [
      { label: 'Mandatory Disclosure', href: '/disclosure' },
      { label: 'Transport Facilities', href: '/disclosure#transport' },
    ]
  },
  { 
    label: 'Career', 
    href: '/career',
    subMenu: null
  },
  { 
    label: 'Contact', 
    href: '/contact',
    subMenu: null
  },
]

export const programs = [
  {
    id: 1,
    title: 'Primary School',
    icon: BookOpen,
    description: 'Building strong foundations in literacy, numeracy, and critical thinking for grades 1-6.',
    color: 'accent-purple',
  },
  {
    id: 2,
    title: 'Secondary School',
    icon: FlaskConical,
    description: 'Comprehensive education with specialized programs in STEM, arts, and humanities for grades 7-10.',
    color: 'accent-blue',
  },
  {
    id: 3,
    title: 'Advanced Programs',
    icon: Trophy,
    description: 'Accelerated learning tracks and AP courses for grades 11-12 preparing students for global universities.',
    color: 'accent-yellow',
  },
  {
    id: 4,
    title: 'Special Programs',
    icon: Palette,
    description: 'Enrichment programs in arts, music, sports, and leadership development for all grade levels.',
    color: 'accent-green',
  },
]

export const stats = [
  { label: 'Students', value: 1200, suffix: '+' },
  { label: 'Faculty Members', value: 120, suffix: '+' },
  { label: 'Years of Excellence', value: 14, suffix: '' },
  { label: 'University Placements', value: 98, suffix: '%' },
]

export const staff = [
  {
    id: 1,
    name: 'Mr. Nikhil Suryakant Bodke',
    role: 'Chairman',
    image: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=400&h=400&fit=crop',
    bio: 'Visionary leader guiding Blooming International School towards holistic excellence.',
  },
  {
    id: 2,
    name: 'Mrs. Vijila Rajkumar',
    role: 'Principal',
    image: 'https://bloominginternationalschool.com/images/backend_images/principaldesk/91572.jpeg',
    bio: 'Committed to providing good quality education and instilling values of respect, cooperation and excellence.',
  },
  {
    id: 3,
    name: 'Mrs. Sangita Suryakant Bodke',
    role: 'Director',
    image: 'https://imgs.search.brave.com/boTqiQ-EbZsBWYB0EIraZMoviKffLxla60R55TeZGh8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbHVz/LnVuc3BsYXNoLmNv/bS9wcmVtaXVtX3Bo/b3RvLTE2ODIwODk3/ODk4NTItZTMwMjNm/ZjZkZjI0P2ZtPWpw/ZyZxPTYwJnc9MzAw/MCZpeGxpYj1yYi00/LjEuMCZpeGlkPU0z/d3hNakEzZkRCOE1I/eHpaV0Z5WTJoOE5Y/eDhhVzVrYVdGdUpU/SXdkR1ZoWTJobGNu/eGxibnd3Zkh3d2ZI/eDhNQT09',
    bio: 'Focused on nurturing every child’s potential through personal attention and care.',
  },
  {
    id: 4,
    name: 'Management Team',
    role: 'Advisors & Trustees',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop',
    bio: 'Dedicated team of chairpersons, secretaries and advisors supporting the school vision.',
  },
]

export const galleryImages = [
  {
    id: 1,
    title: 'Campus Grounds',
    category: 'Campus',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxBytjZszhSeGsv0-rg8B4PiCHatAf22Kw-Q&s',
  },
  {
    id: 2,
    title: 'Science Lab',
    category: 'Facilities',
    image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhUTEhIWFhUVFxkXFxgYFxgYFRYVGBgXGBgXGBYYHiggGBolHR0XITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGhAQGi0lHyUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAKgBKwMBIgACEQEDEQH/xAAbAAACAwEBAQAAAAAAAAAAAAAEBQIDBgABB//EAE4QAAEDAgMDBwcGCwcCBwAAAAECAxEAIQQSMQVBUQYTImFxgZEjMlKhscHRFEJyouHwFRYkM1NiY4KSk7IHQ1Rzs8LTNOIlZIOEw9Lx/8QAGAEBAQEBAQAAAAAAAAAAAAAAAQIAAwT/xAAnEQADAQACAgIBAwUBAAAAAAAAARECITESQQNRIhNx0TKBocHwYf/aAAwDAQACEQMRAD8A+hZag41SlrEL9NXjV6XV+kfGvRDzUhiWaWP4ebix4/fUVocLkkl0EpjdMi4uOyq8fsopGdPTbN8w3dvxrGEDL8GDY+o9lGIcqrE4aRQPPqQYVpx+NIDlKq5YChBFj9+40A3iuur0v9dAhDClzk5txwgTKEzKeJjQ/fsJDbv+Hf8A5ZobDYsoUFJMEaGn7XK3cWrj9axHEWqXfRansVc27/h3/wCWa9CHf8O//LNOhyoH6P632V34zj9H9b7Km6GZ+zONrKHObUhaM8rQFpyyQRnAnW5B/eNFBVX7d2gMShIyZVoUFoVM5VCxERoQSk9vVQLTuYA+rgd4qlfZLnoICq9zVSFVIKrGIOkhxBCVKJCkwkSTorT900Tlc/w738s1SnEZFIc1yLB7j0T6iaf/AIxfs/rfZQ76KU9ifK5+ge/lmvMrn6B7+Wac/jF+z+t9ld+MX7P632UXQzJncbnhKVNOJClpupECxzkT2JNXlVEbX2pzym05coTmVrN4yj2mgyqqX/pLhPNUSqoFVeFVJJDGYnImYJJISkC5UtRhKQBrJqbOHcSkD5O+eJ5s3JuSe0yajgHQH0uqGYNZsiZgc4RBX3DMkdp6q0H4z/s/rfZUu+ikl7EZbd/w7/8ALNeFt3/Dv/yzT38aB+j+t9lRXyrAElv632VroZkz7xcSJVh3gBvLdr241W0kzmV5x8Ej0R7zv8IN2rtxbwHRCUzOWZPaTx7KrbwxIUpRypAmSLzwiezxETIkztvTy0bWUkmmUlVUqxAnLIzRMSJjjE6VWvEddI3sQflUi/ko+tXQ5jjEYiBVCEFZlWm4fGvcNhyTKrn1Dspiwxr1CfrAe+kCWFZpowzVWFapk0ioZaRAN17kq8prgmgTLMJopCapYFqMbTXU5ElJ6Cuz3iisDilNtgp3qVI3GydRVSm5Qrs94r1KSG0z6SvYmjs1gTj8A24SGyEuQCUbjIno/fwrI7Rw5SSCIPA1q8Z+eMa80fHmqAB55tsOoUrMVJ5wC6YIAm1xff66lKFN0xi5Rppw4dlXsYqaaba2C6z0ozN7ljQfSHzTSFTV5H/7SYbNvVMqnqI0PCl2HcotNYxWvaq0kpLQkfr6jiOjpU07WV+iH8f/AG1640FagSNJFTZZSdEdvRmD3CgTwbVV+jH8f/bU8JtGXMqk5c4kXkFQ1GgvF+41YMMP0f1D8K9OGHoQdxymQeOlao0YaF1ILoJtyR16EcCK9EzrasYKfMpI6jTRnYuIUkKCWoUAR5RWhE/o6ShdX4TaDoSAFrhPRtmi1t1SykN/wFifRa/mK/468/AOJ9Fr+Yr/AI6A/CL3pufWrw7Re9Nz61HI8EcQwttxSXAmQEjoqKheTqUjqqOahhiColSiSSTc62t7q85yrRLCM1RVmUQhsStZypG6TvJ3ACSeoVQXKHa2klKswcAIkAgwRxrGNCnk5iQICWbftVf8denk7ivRZ/mq/wCOkp5RK/xB/iNVq5Sq/wAQf4z8ankfxHauTuK9Fn+ar/jpIqcxzZeibZSSn6UkCfCqndtOrF3VlPDMYV29VBqxVUr7Bz0MSuiXnfycEn55HcAmPCT41nnMdFMMO+HMKpOW4GcK39J1CLDsSb9dJDBHXiownvO4UPhGfymP2c/Wpts3ZylQlCSTwH3tUEoDG0EpMLPNAQNEqLgEdZArGHGFw9qNaVAUL2HVBkgcOvjuoh9scKoCfJr7R/trGZfhUWo9tNLtmHo959tMUmpZ0RIivIqS21RNUYTEpcQFpMgiRQYQMC1FtihmBRaBXU5F/PltKliJA33FyNRQxxR5pJtda5EW0TuqzGjySuwe0UCoeRR9Jf8AtrJAxri1DnlXvzX/AMXGgcLjXG0sJSYC3FhQ4iUCr8Yn8oX/AJJ/0qXNWThf81f9SKF0PsdYbbDiwkqy9JwoIixSAOvrNZzaeFaWQtoBClAktzaxglHV1UwwHmt/56texNZrbWNbACM/TS26CADIUpUp0FiReiJD5MhiMNFxY0OjFEWNeo2oCVdIKRJAI3BLYUZHbNV4xgxmF08Rp9lYUwtOJpjszbzjE82RB1BuPsNZloHjRCUHjUlGs/Hpzepsd3217+PTnpN+H21kVYUEyakMEmiIfJjfGbYDrhWVJzKgGLSRoY4xbwrufpV8iTV4QeNIB/P0fgOU62E82FIAkkSL3ufXNI8h41BeGBMmtDJw1H47Oek34fbXHls56Tfh9tZf5GK9OCFbxQ+TGJfm51Nz2m5rznaGDR416jCkaUkhF1WSCSeAJMcbV4nBrAgIXA/VPwq/Z2IeZJLaoJEGwNu+jzt7F/pPqijkrgTLwi/QX/CfhQDrV99uPHhWjd5QYyI5z6opA42skkniST41lQ4A8S7lEkgDrMUte2mkf3iP4hQO02iVAuSpavNRwFCfgdxfm4Y/xD40mHODd5y8gid1xWy5O4MrQ4lUgZG9xJjnVqsN9C8i9gNYdALoS45MhAu2jNNyfnkRppV7XLRA51znjzmdKCQiyS2SlQgjQALFprEs1OHXkCENJLYLmUqI6SwI6RPC+6sQhP5ej6Kf9QU+a5SMLWmcSiEvEjMqIRIjXQVnWMUg45BStJEATIN+cBPqpQPk3+IFUBslCgBqewfN3+NXYqSDlvQaiMgUuQU2MDWTFrfrDQ0pEb1Ab8IobGUHOqb5dBrN98T1aU42NthtXRX0Tx3Knr3d9uBNZfB4KdT3J7CddNxv1WHzqd4bZpEGyd9rq3HXdYqFu8rFdNYwlDjj5Pl06jR7QUMojj7jWW5Mq/JWfo+800KA23AJ1GvECLDRItMCBc0l5LufkjP0Pea4SHsTvZJjSi26EYoturOZPFmGlEawPaKXuO+RRInpL6vRpji/zSuwe0Ugxrh51lMmClVt3mzMdu+lAx5iUjn3L35pVj1t0vRphQR/eL9a0/D10ftNwIceWROVrTjKADeqGVdDCkaZlnuzJNAlGCPRa/z1exNYzHr8ovt/2itxhAmGjb86YjTRNYnabKi6qEkiREAx5go10OShIlJ7F/6aqa7IcKSY0OYEG4N0DTvobAtWVmHp6j9mqmeGbA3bz7W6y6N7EbOlW56pQbUDtPGrbyZYvMyJoKfA2DgqYdFLdl4ta0uFQHRTItvqtnaDhI83XhWgUcBwVMOCrgUpUEqAuJoxeFSYgCsIvDgr0LFD4kLQqLRPCinuitIgQRe1MCkkqq1FMEYdNrChcarKoBIGo3ddAk2kCjGWRQ+KcUhYCYuOFOtnDoyqJ7KxkUN4cVM4YUwViUpgQNRuqraWNKFQIiOAoKotew4pRtZqEEjiPaKdObQVzTirSmIsKy+O2opacpIuRu6xSkDaFO0G5x6R+y+NGrSU5ADE8PpJHvqjGkDaCf8AKHvo90Xb+/z0UrsH0aLZTUI70+1dXJSA0uOLftRV2BV0d27cP1xUyuUKgCxTutuFJzfopXh0qcGZKVD5QRcA2kWvWMRstk44JLaSkpBKYsSXINtNLVvzBWAf0xBjtG+sqyf/ABJMR+bTMf5orCOcVyWwYuGgjrStafYqlS9jsNnnOddXCwcpcKkdEJIT0hcSU+NazFAEXFJ8Vg0ltQT6W/iVNA05nsj5XqfiAq2wrRtISPXu7xvFhx30fszaq/NWMyeOhGoN9CJEX32kk1HC7K4kDsEnQ7/D2dp6ME2mCJVvknfa8aA29o0tXTWsSQ44x8ttMJyk5ePF9bDSEIQhZGYglaokTBgJ7IpThOU+JaQlCFgJSIAyg27TSzb6QMc+AIAeXHUJNUGvOz3I+orxLqdG0n98j/aapO3XU64Y9yp9got8gkwQew1TFWcjxvlSk9FbNjqCog+yjG8ZhXI6SkETBIzaxaRePjWb2Ltn5Q640psAIzXmZyry6Ed9M3cGjhHZb2VjD7FtB8u5HUKDiCLKGcWgCD4VzWzXS20gI8zNMkDUiB6vXXcnOT6Uw65KiboSq4SPSI3n2exxtfaSMO0p1YJSmJCRJMkJGp4moe5wjosVVmb2SeadYwroHOSpRFiAnmyQZGplO6tW4qN58TWMUQvazLiSYUgLE8CysAdW6tg6ahunTKgJtRIU0sK6Qyq1vuNYppXtPtRW1xn5tf0Vew1hU4VxITY+eSSLjKY3irwc/kE6Balm29G+w+2mqBale2jZvsPtqs9k76Ctg+Y59GvW2NCOIqGxHQELB3pgUXhU6VRHpB21TCk9lH7MfzC+6hdrtyU9lds/ohQOpFqkr2MNoISYNqHxwhaeyuCDaiMcxKh2VhDWFiB1UBjVgrHaPbU2jAIO8WqPM3HaKxhipsF1M9Q0nfRbOI6BUDbKCOjB1PBZjShHx5REcU+2vErhkjilP39dAN8lZxhKx2j20Rthw853UpZ89PaPbTDa3ngAbqfY+gfEO+RdjgKT7MwSVjO4TrZIGsbzTFb4UFsiAowLeuaIUhKEhKeF6QAcQ0kqzZRPGLxwmqWh0gOGlutNFO0IhKs4gEwb+qkGPsO6EiTxAntWsfCiec8mevL7qSqxDbaCl55tuVBXSWAbOKVproatXtplLBWFFxETKNSErCLZv1jE/q0A/Q2bxEvuAmyH0x1SASfvwrM4BKhtEmJlAIjgFo4dhqz8ayq7WG1OaVyb8bwKVOY59eJzSEL5rLawCM0x0eusJ9Bxj8A0nc2iQ2SEE9I+cNYCOzeZ/dpIhp0+c+vuJHtJpjhGegtJKlWBuSTOdHwqlF2RtN9FatpPKGuUdX37PHtojZ+PWiAVBQ4HXhY7rxa+ttJr1vBp9E989Y39tFsoA3Ad3Z8B4Vb3mSHFfFu3yPlu3m1HHPEpIzLUsTvSq6dJFwRQ/NngfA19c2phQ42BGiv/ALUFyWwn5IzYeZ7zXBo9mWKl4dxSkgNr89W4gASm5JtFebWStgM5iRnUhroquFGZPCAKepdKQlMlRIklRJt9/ZSjb2ALuRSAMyXUOKlR6QbCoSkaA36uunkIg7ZXJVrDlTyHHSpdiFFJScypOiQdeumuDwWdxKSLTJ7BePd31jML/aOy6gt8081Gq1BBg5gAAnMSSVQNN9bvkyytJJcUFKg6CAASIHWeu3YKm8FePI2x2NS3rqdB99KUYLlPhX86M6ba5oyqHFJOoqjlA701aGABfT1dprKO4ZoAg4ZszwUtPvNGc1Fa3GOMZjmkbSQ6pxCW0t3UVDKOgsXOm8eNNXeWGAn/AK1j+Yn41gXXkpOcMJlJyDyqpMtzoUkRAArHY/YmHdxBzrIW4c2REAgX1J1iPRoeQWz7Q/yrwSkKCcWwolJgBxMmxtrWdxPR83o9lq+etxs988zhZUG0qzqWVnKuI6JTAmRpWywOLcdbKnQAo3iQYB0uLcacg3T1pNqHfwaVxmTMaXIo3Di1EpQOFUAtw+FSjRGvWavbgfN9Zo0IHCh8a+G0zlk7gN9NCFisTm1QLdZqxt8D+7HiaH2SE5bGbk8YJvFMAkcKBKxiz6A8TU1Y8nVA8TUwkcK9yDhWMdhlrcPRbSSIsVAa2tNRxGMW2rKpsSIPnTqJFx1Va0YCoMG17W6Q40v2xh1rdSQ4UhIQVQBK/JpmSd3ZWJvMC2drlTiAWxdSRObSVAVXhsevI4VgKCQhIGmp9tW7Ackp8k2qHD0lecIUI7+FFYMHIshtDkoT0VWFlr1O8/ZTVGQ1ryXAtTtMSDzX1j8KtXtgkzzYmI841Y+0k4fnS0G1B3LabpI6+ugwBRU+jovKfkoLsdjy3BQ3BUbnMT7RVu1Me6GmSgwVJJVv0jj21RtkCEW+d7qv2iPJMwPmn3VaOe2+RGdrYg/3kfuj4UEMbiXTlC1K6kjXuSKNebjzRvnT79dR2S+42slt5TKldBJSYUpSh0Y7xPdS2kqznny05l8gCsMlLoStABBvmF++a0eGcAZXEZQ2AI0/PydOs0j2+/OJUlzMtwJSlRJABUhsJUZm5kE08waEJwqkBB/Nz52nlwTx1PqFQp6Oj8uFpfwesY5AgXMxECSSRIqhzHZX8+VVm4g2Os1Bl5AKM2HklQTdxQhQSYVZIBEJ3Uds5TS30E4dBSWASgqWQVE+dMzMWjSkoMwOLK56IERvnWerqpmlK0JVmgSAdYtO/SKWuYZSFEpyIQd4CiE3Jgyqwvr4xWg2NiCsKKgmwiw9BxSN+6E+s1rA1moSrcO9Sh2BXt7h4eJGCxShA6ShpcdmhAtqKYbQZblSkJSCReABJkXIG/rr3AJ6A6xXT9RSQ4/ou2jLBrDiDYi4sRB0n30LyXT+SM/QHvpls5Fj3e+guTI/JWfoCuOj05UQK2E9JSjASgEncAMxNYxn+0XCB5aFOLUnnFALygISgAZSMo6QKp13Qaa8sMXi2lNJwnNEuE5gtUKj9USJGs6mN1LsLhFEc46mW3HEDyYWSpKlpSoqAEkxOmgBo5KiFWB/BCsOlC8WhLgUordQkIW5qLylXR80jrTNfT+R+1sPiAsMPB3IlAJEk3zQSSBJMGsnybwOF5wOMB9xIBhxzotA7iiUpLh6wCnW81utkPAqUAdwPgftofQrsScpMXzRWooKkzeCBGgFjrQ4ZzJBUkpJ+bIMd4pB/aHyqSlamGcqzmIckKBQpBTA0g7/AArPv/2gP6cw2f4/jTlk7lN2nZzZuUCZBmLyBAvWN2ytPyiAAVZnCkTBhICbbpMqHfRnJDlSxza/lRLbmeAJJlASnLqDoZGu6rcVtjArzKPRUtJSVp5sLg7sxPfTU+yWmlwJV7dSpYC2EKAKOitaQuW0lEKAzpKdCADqJ6qP2VhnEJAIHNxLZzZobPmtmwJKbCY0A78xtXZrGdPyV5JRl6XOOJzBcqnzRERl9daXAbSYQy2hbwlKEpMZiJAAMGKEU4kNMPpRANK2tr4aQEuEkmAAlWvaRV22MUphIOQklWW6ovfh2VUCh61wCeF6yO0dvrVlLaYIUY32jf41o8QsqwuaAFqTG/zjnn2Ch/wO2jEtFtAS3kVmEk5ipQCfOJOg3VSkd7Oenp6UfHNIcnHVZJUEpJmQBFPA511zezm0rJCR1C8C4k6zpNWHZ6OlIBMG53XSBHrqYX5oiXQBJIiopxKTooHvqw7NbyhECCDJ4mU7tNDVJ2K0DYDwArQU6TSvKlwqMiAeFs6bTu7a7aLwKpiJQ2Y4S2ir04UIQ4QozkPURBBsR2Ul2i8UrypiAhoC37FumcEJ/kF7Kfw6VthfO5y6kjLGSSsRO+KMZ2gyGHi4FhKFNpJQekVEgzfTWIpJgFEvNSB+cb3D000XjWwcPisxnpMiFXAFuPWaFngdb/JCPafL9OVxhtsqTnCkqWel0dxii0baAwoxCk6gdEHiY1rB43YykmQtJClADvNNXWXPkeW5ywCMu5Kt3qqEpTq2nDbYJxLwSSDdRTrpGtDbP26l3ELw/NkBsG56jF+HVWZ2diHMwha09QMQcomxpk084pRTnczKB6QUmRHGU3rtvMbnR5/j23leXcNK9zfV6qU4rZWFcdbdcxSmlNkEIDSlgwZ85J1OnVVGydiYnEgLDuJyEm+RrKYMEA6620pjjeSygQleIW2SLJMAqHG8z3VL54Oi45MztBIXiUOxZ1RCgR86TII8R3Vq1ISGljg2B3c8k++lieRrgUFHEqVCs0KyxPGwrQfgyGly6M6gExfQLSqeG4jXhRA07BNgHGFpU5qUyBqL/NgaE5T7av2MEHFBKTIQxkMGeklcbqIxGxeeSErVmymRlgEHjYVRsrZ4w+LyJCz5EqOa6pKxew6ql3y64FLg1yMOK8ZYS2FBCQBl0Fh85Rt2z40S3Eajxqt+IVfUEfVVSLAHsSFiyAIG6b3F69wj2UNpIIKk27gJ93jQXPBIWUKghBBO9OZSB3GM1CsY8w0SoqDaRJJnzwJJ7vbVIls2+ybz999L+Tf/AErP0BRnJ9yc3330Fyb/AOla+iKhnRCx7ZanFpWvDqK0TlUVtyJ1jpUSxs9xKQkJWkDQBaLU75hfpn6vwrlNLg9M6cE/CkmsSYnZbkApN9+Yg+wUw2UzzbgmLjKY6/tik+2ca+0D5XMAuJUEi3alIpNy7wmIXh08znVCwVhJOYpyqiwuRMWHUdxrN8G5tNTtDk1sxThLzDZccJUZcUlalHUwFe6s/tHkdgCPJtZf1gtZPrJHqr5odh7RUtA5l4dMZZStMQbKJNkxxrZYDk7tErPOY7ogmQkC5tFsgFczrw/RzvJPCoQSpL1ibghSrCbDQg7rTWWfGywSFO4oEbiGgfAivp21FBtsKWoJANyTA8TSdv5K2wGcQEPB1x9wgAuOJJWVJCUoBXMkC2k1SI0kjGsN7NSguA4tSZiSGwCeANpI1rSbE5NM/JsOt1AU46jnCZVoqFIETEhJHjSnbWxWEqaAwqmQvED864kqcw5OUpDQcUpOoMqAOg1tW7xCEIIS3YCRA0TGUBI4QAKrPZOlEBnYWHRBbw6MwBIMSZERr10j5ZZ4TKtFzc9R4d9alxw5dYEHuNo99XHFoShqAlJzrlRygrvMSRMAbhVq3g57aS5Mfiy58iaUgCeiTrv52dTPo07fY8qgwD5wA4QpRSfZ4VHaGy180hoZQoECM1ujzkweyKNewZU6mCOiVHztxNvbTWyEsromBdQ+4uKkpMg989ykEe/xrm8OoqV5uka75SY8AamjDkpUZT86+YaGPgaBq+/o8OiT1H+pIqt1dGYfD5ebUoJKQYIkEGVAgd4FU8oFALSUgAFEwAIHSVItw0oaKzpWFcyhz6HvFItosw5+40fFls++ney2S6HEiBKYkkASb691LduNlL19MjcEGQcraEEgjUZkqHdWFL8gbZjBLzVtHEK7kqCiT1AAnupptzY7uVaG/nuNdEQTIWAQqB0gNJ/Vo7k/gw0FOLF0oLi53JAzJR2kwT3DjVeyFSWlGCoqmYEzzpzeIJpRz+Rpnz/bWz0uPhSQlKGwAMoylZTMqUBvJ9QAp1sRpWKW08VDOpfNrHS6S2jKVWBGYoknrBPZ7yg2bzSgtA8k4JTfzTvR3bjwI66hyDXHNzby7h7szA+NaulbS8OBPtrbCVvnMtRDctosVSlJIKpOpUZUe2q8JjxEoS4RxKPtqDKU/LOmmRzpCgOiSCogidxrX4vY+Dbw7zjLS0rQcsqdJGYrCZg7rmq/Ui/pX/f3Ifwpv+vX+P4AOR2KICMuYBWKKVASJGRqSROnwrSvMlvEIQslS0tpGbW2UXk34eNZnkqktow/FS+dV+8QEj+FKT31r9sNnn23NZCkk9hkeogfuGpbpWFG1QorpHyh5Ps4spLmYKSCAUncb6G1M1rodx6KDomZN7kIpP5nEx1KT7x8KGw+ysel7m21oU8E5wVKlBaBiDmHpbq2qcSKEwK//EJ/8uf9QUNFJik4LbfDC+CfhRCMFtbmyT8mzzbzI3AWjgVeqtgXKiXKINMMMDtqCAnCwrzhCYV2iL0jXyB2gSSEMJkzCHCgdwTYCvqocqYdreI+R82wfJrbjP5rEBE6jngr+tJre8k2nBhGUuRnSnKqLjMkkGD2ijueqGwVeQT2r/rVQ0ZMK+U1Fb9j2UO2kkAxY/fStAdltcD/ABGhuGzmmNx7qSTmuM0jhPsorZqS44lO6ZPYLn4d9ah3Y7CgQWgZ439tTw+AQgyOERA91T5FrBitk4rEOYpxLwMArtlgIhUIgxeR461biGTmt7YrYLwQJJJPd8ZoRexUnRXiJqDofL+UuOxJK2fkDjzQUClxJUc3RB0CTYGR3VncArHJKkNYVxsqupQbyOKPW44IHZHZX2d3YwBsuOxI+IpFth/mVhBKldGZA7ba9VdEznrCPnY2ViCtltxuHVPpdUZLi0toBnnHdN9kg7jWwxR6XeZ7bfZVh24kah3ubWfYDROC2005ICiCPTQtHhnSJ7qry5pHgpEL8SJAvFiPGr0EfJ0k9KFEjrOYD31q2FtQPNOmgB9gpDsLZ6nGk5jMOuGTA6JdXA7AAB3VedHL5sdfv/oye3HHXGAttzLJAOZQG90G5Otq92mh4Yxgh1QQVOZkzYgWjskE052rscnBoHNzC9Ivq6ZjdqfGmG0tmK59ghHpcIEqOp3a1IxGVwWHxHyx1BeXl5pEfSlmT2kZh+8ajs5jElnES8qQXinqGSEjuJBrZ4bZivlrnRtlF9393F6GwGy18ziRlgkLjTeBpx0pNDP7I59LDLi3lKhYmZgkPKJJA/VgdgqrlZgcSp9pDL6gFITExAJ1kncDPcK0yNkLODQhKQDngT9I6jXjRe1Nmlb7STAKmSBfjmt261vRM/OoVJbCMIppBUs5QMxHSUBBUoxvWqDG4JSN1ebOeS+ENKkKbCVpJHAxlvqhSebHaJ7Xf4uqOiZ7SojWvcHsEoWSpAuCDEg7iO+QK1RljXYi2k2twpPNqEXOYjpmREwTaxPfQmGxyW1JSkgEZImDqu4B+dqo6Vs9oYxgsLyELcjIlIN8x6OmvGseeTLikFzMkOBQgE+iJ3aHXjStEvH0T2g1OExKEmOaSlbc3gA2336IInrNZJrFFkoR85DZB3Qtag4pXju6q2yleRcYKPKSjOsR0WwErULecTBAH63jm8DydxDnyhbjUZ09EFQmVGeu4iteQafjELn8KleOQ6FLyO5VgJjJJBzlU31BPfWvGBLuEeCQolxSVBJN/PBVppxFK9lbPLaUIW2UqSrKmeCoBg77AjurYbNwzjd1iITpIOpSbRwj61DLzzAhHJTDpyjpykDRVpSABAjqona2z08zmSSSghV40uDoOBPjUFbRVMwD99a8Y2gtashT0TM8APhU1nSZETzlCKVNXKYWfNSSNxiopwqxcpjvHsmrJ4IBNUbOTGO/9A/1ijko7Z4QZ8KBw7gGMkzHMRMHXP2Vox8l9miJqJVVJxSOJ/hPwrlvpGs+B+FY1RdnrzPQ3ypPH1H4V6Hhx9RpgeS+wnPV+wD5BHar+tVB5rTeB1H2UTsNYDKQSAelv4qURU6Ky0QYxJTrpNNMds3DvgJcShYBkCbTxpSUTXBioeabO4X/AIoYT5qXEfQdcR/SoV4nkk2nzMTjU/8Au8QR4FcVSzhoM/fWj8IspUkkmAb3MRU+Bf6qKTsF4eZtHFp/eQv/AFEqovZmDxLSiV41x4ERldbZgGdQWkIM9pi9Twza0OnMslN4BM6m1cvELno+wUQvyDV5zqodyY9pNJ9p4cZ+lKjl1tpJ4AUVisUpCQokgTER1UHmcXBiejxuZM61ecnPe/oHytjVJqaHGhuI7q9UmSQQQb2Ig6V4GPv4Vfijn56JnbjCRYLPdHtNV4BbZYBK1IGYmUhJMKWonzkkEC82panDimuDaBSlKjCbi0bzeskTttyilzb0qmYAJtlMHhMifCuTyg6RVNojLFgTvFp9dPDgGL39fWdK8OzmOJ37xNJEFDW3tZXM6W0HVapL2+Y/OHN6Uad0RTM7PY9I6cR668/BrMxn9kadlYYLsLtrO42nNfMJMa67oHbRW2VBbzaUryqSkSeBkqmrBgW09JCukm6dDJGlovUAjMu+qgd289nXQK7D2MZlI8sV9cZfUIqt5angYeLcm9pkdpnLaoIwZmrsLg8xjvmiIusGw7Da8qcoRkO6bm4uobwaNSmBlyjfokX8DXDZ3ndvv+BqPyGFQDI7wBGtYwPiMEhBLqLKIggCc0+lwjiaGONJhQt+8oDduBj1UxYYyzv0id95olrCpGfoJI84SJiQPhWBKgGy2m3+kVDOk6a6CxvqL/fexTgRJlcjtigcA3lRmgDMTuHVHvqYfIVG6/XuJohSaJFptJjzgOs26rUPjGGnBkhQ7FK9kwabNNJgyBfqG4GhMfCAsgRuHfashfQqwOFfDDnMKQFmMhWklMg3m97UI9+F0/Nwbo6kuIPiXVeyjWNPv11aH1DRSt280kpizB4vGqdSnEbNbQkzmdQ7miASOipsTcAedvrtsPYlDoTh9mIe6A8qtwJgyZTAQrSAdd9N/lK5138B8KG/CDhcy5rRwHHsrcm4+gHBq2mVCcNhW0lQzDMoqCZvBzAT3V5jkuB5ebeqw1t304W6o/OV4mgXmJM3NUkRp/QOMOlXUam1hYqYRVzdWc/3IKRAoHAo6Cfvvo55e6aGZTCQJqGdcocJbqzmhwrq6gx6pECYoPGLOURXV1DFATgcJBKlGNLii2sQu8J1r2uoLCsSZSAb3ofDApEgxdRjUa2tXV1KDQTicRnACkiUzBGumnZVBXFdXUkC8Ci0Hojvrq6sZnOkfftVXqyM3eqva6sJSFC/YPamvJ9qvZXV1BieFXBSdYj+o1ZiPm3Mx4cAJ4CK6upMMAsOIEwCk39k99vCuffCGwgWMX7711dQNLsJi8yDHnJif1kip4h/ohQ4KHqFeV1E5G8C8LJIHAVYtwi3FJA7Z19ddXUgjgDe1rRbhUFt+UvuEnsgfGvK6ijCeFdKoUDEkg+B+yhdqOXCeJKu6YHv8K8rqfZn0dh0mNPvepls8Nwrq6kD2L/vUGE+VHZ766urAMVIoZayDaurqpHNnZQdRU22hXV1LJQvdT0z2muy11dXNndH/9k=',
  },
  {
    id: 3,
    title: 'Student Collaboration',
    category: 'Student Life',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop',
  },
  {
    id: 4,
    title: 'Art Studio',
    category: 'Facilities',
    image: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=500&h=400&fit=crop',
  },
  {
    id: 5,
    title: 'Sports Arena',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=400&fit=crop',
  },
  {
    id: 6,
    title: 'Graduation Ceremony',
    category: 'Events',
    image: 'https://thumbs.dreamstime.com/b/graduation-cap-diploma-table-books-150016685.jpg',
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Williams',
    role: 'Parent',
    message:
      'Blooming International School has truly transformed my daughter\'s educational experience. The innovative approach and dedicated faculty have made learning fun and meaningful.',
    color: 'accent-purple',
  },
  {
    id: 2,
    name: 'Ahmed Hassan',
    role: 'Student - Grade 11',
    message: 'The environment here encourages creativity and critical thinking. I feel prepared and excited for my future.',
    color: 'accent-blue',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Parent',
    message: 'Outstanding teachers, modern facilities, and a true community feel. We couldn\'t be happier with our choice.',
    color: 'accent-green',
  },
]
