import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginForm from './LoginForm'

it('renders the Login heading', () => {
  render(<LoginForm />)
  expect(screen.getByText('Login')).toBeInTheDocument()
})

it('renders email and password input fields', () => {
  render(<LoginForm />)
  expect(screen.getByLabelText('Email')).toBeInTheDocument()
  expect(screen.getByLabelText('Password')).toBeInTheDocument()
})

it('renders the Sign In button', () => {
  render(<LoginForm />)
  expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
})

it('calls onSubmit with email and password when form is submitted', async () => {
  const user = userEvent.setup()
  const mockSubmit = vi.fn()

  render(<LoginForm onSubmit={mockSubmit} />)

  await user.type(screen.getByLabelText('Email'), 'test@example.com')
  await user.type(screen.getByLabelText('Password'), 'secret123')
  await user.click(screen.getByRole('button', { name: /sign in/i }))

  expect(mockSubmit).toHaveBeenCalledWith({
    email: 'test@example.com',
    password: 'secret123',
  })
})
