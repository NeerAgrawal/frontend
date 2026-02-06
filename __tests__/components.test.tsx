
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { RestaurantCard } from '../app/components/RestaurantCard'
import { SearchForm } from '../app/components/SearchForm'

describe('RestaurantCard', () => {
    it('renders restaurant details correctly', () => {
        const mockData = {
            name: 'Test Resto',
            rate: '4.5',
            votes: 100,
            price: 500,
            location: 'Bangalore',
            cuisines: ['North Indian', 'Chinese'], // Array
            rest_type: 'Casual Dining',
            dish_liked: ['Pasta'],
            reason: 'Great food',
            rank: 1
        }
        render(<RestaurantCard data={mockData} rank={1} />)

        expect(screen.getByText('Test Resto')).toBeInTheDocument()
        expect(screen.getByText('4.5')).toBeInTheDocument()
        expect(screen.getByText('"Great food"')).toBeInTheDocument()
    })
})

describe('SearchForm', () => {
    it('calls onSearch with correct values', () => {
        const mockOnSearch = jest.fn()
        render(<SearchForm cities={['City A', 'City B']} isLoading={false} onSearch={mockOnSearch} />)

        const input = screen.getByPlaceholderText('e.g. Bangalore')
        const button = screen.getByRole('button', { name: /find/i })

        fireEvent.change(input, { target: { value: 'City A' } })
        fireEvent.click(button)

        expect(mockOnSearch).toHaveBeenCalledWith('City A', 1000)
    })
})
