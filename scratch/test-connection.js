import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY

console.log('Testing connection to:', supabaseUrl)

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testConnection() {
  try {
    const { data, error } = await supabase.from('clientes').select('*').limit(1)
    
    if (error) {
      console.error('❌ Connection failed:', error.message)
      if (error.message.includes('FetchError')) {
        console.log('💡 Hint: Check if the URL is correct and includes https://')
      }
    } else {
      console.log('✅ Connection successful! Tables found.')
    }
  } catch (err) {
    console.error('💥 Unexpected error:', err.message)
  }
}

testConnection()
