import React from 'react'
import Heading from '../Heading/Heading'
import FruitsCat from '../../assets/fruits-and-vegetables.png'
import RiceAndFloorCat from '../../assets/rice-and-floor.png'
import PulsesCat from '../../assets/pulses.png'
import SpicesCat from '../../assets/indian-spices.png'
import OilsCat from '../../assets/cooking-oils-fats.png'
import DairyCat from '../../assets/dairy-and-eggs.png'
import BakeryCat from '../../assets/bakery-and-bread.png'
import SnacksCat from '../../assets/packaged-foods.png'
import CannedCat from '../../assets/canned-foods.png'
import BeveragesCat from '../../assets/beverages.png'
import MeatCat from '../../assets/meat-and-poultry.png'
import DryfruitsCat from '../../assets/dry-fruits.png'
import PersonalcareCat from '../../assets/personal-care.png'
import KitchenCat from '../../assets/kitchen-essential.png'
import { Link } from 'react-router-dom'


const Category = () => {

    const renderCards = category.map(card => {
        return (

            // Card
            <div className='flex-1 basis-[300px]' key={card.id}>

                {/* Card Image */}
                <div className='w-full h-56 flex items-center justify-center bg-gray-50'>
                    <img
                        src={card.image}
                        alt={card.title} // 🔴 added alt for accessibility
                        className='object-contain h-full w-auto' // 🔴 replaced absolute positioning with clean scaling
                    />
                </div>

                {/* Card Content */}
                <div className='p-6 text-center'>
                    <h3 className='text-zinc-800 text-xl font-semibold'>
                        {card.title}
                    </h3>
                    <p className='text-zinc-600 mt-3 text-sm leading-relaxed'>
                        {card.description}
                    </p>
                    <Link
                        to={card.path}
                        className='inline-block mt-5 bg-linear-to-b from-green-500 to-green-700 text-white px-6 py-2 rounded-full hover:scale-105 transition-all duration-300'>
                    See All
                    </Link>
                </div>
            </div>
        )
    })
    return (
        <section className='w-full bg-white'>
            <div className='max-w-[1400px] mx-auto px-6 py-16 '>
                <Heading highlight="Shop" heading="By Category" />

                {/* Category Card */}
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-10'>
                    {renderCards}
                </div>
            </div>
        </section>
    )
}

export default Category

const category = [
    {
        id: 1,
        title: 'Fruits & Veggies',
        description: 'Fresh fruits and vegetables delivered straight from farms. Perfect for daily cooking and nutritious meals.',
        image: FruitsCat,
        path: '/fruits-and-vegetables'
    },
    {
        id: 2,
        title: 'Rice & Flour',
        description: 'All basic kitchen ingredients like rice, flour, pulses, sugar, and more. These are the core items needed for daily meals.',
        image: RiceAndFloorCat,
        path: '/rice-and-flour'
    },
    {
        id: 3,
        title: 'Pulses',
        description: 'All basic kitchen ingredients like rajma, grams,  pulses, and more. These are the core items needed for daily meals.',
        image: PulsesCat,
        path: '/pulses'

    },
    {
        id: 4,
        title: 'Spices & Seasonings',
        description: 'A complete range of whole spices, powders, and blended masalas. Adds aroma, taste, and color to every dish.',
        image: SpicesCat
    },
    {
        id: 5,
        title: 'Oils & Fats',
        description: 'Cooking oils, ghee, and butter used for frying, baking, sautéing, and daily meal preparation.',
        image: OilsCat
    },
    {
        id: 6,
        title: 'Dairy & Eggs',
        description: 'Fresh milk, curd, paneer, butter, cheese, and eggs. Rich in protein and perfect for everyday consumption.',
        image: DairyCat
    },
    {
        id: 7,
        title: 'Bakery',
        description: 'Fresh bread, buns, cakes, and cookies. Great for breakfast, snacks, and tea-time moments.',
        image: BakeryCat
    },
    {
        id: 8,
        title: 'Snacks',
        description: 'Chips, namkeen, biscuits, popcorn, and munchies. Perfect for quick hunger and casual snacking.',
        image: SnacksCat
    },
    {
        id: 9,
        title: 'Packaged Food',
        description: 'Instant noodles, pasta, cereals, ready mixes, and ready-to-eat meals. Convenient options for busy days.',
        image: CannedCat
    },
    {
        id: 10,
        title: 'Beverages',
        description: 'Tea, coffee, juices, soft drinks, and health beverages. Drinks to refresh, energize, and hydrate.',
        image: BeveragesCat
    },
    {
        id: 11,
        title: 'Meat & Seafood',
        description: 'Fresh and frozen chicken, mutton, fish, and prawns. High-protein items for everyday or special dishes.',
        image: MeatCat
    },
    {
        id: 12,
        title: 'Dry Fruits & Seeds',
        description: 'Almonds, cashews, raisins, dates, and mixed seeds. Nutritious and perfect for snacking or cooking.',
        image: DryfruitsCat
    },
    {
        id: 13,
        title: 'Personal Care',
        description: 'Shampoos, soaps, toothpaste, skincare, and grooming essentials. Products for daily hygiene and self-care.',
        image: PersonalcareCat
    },
    {
        id: 13,
        title: 'Kitchen Essentials',
        description: 'Foils, wraps, tissues, and basic kitchen supplies. Handy tools for cooking, storage, and cleaning.',
        image: KitchenCat
    }

]