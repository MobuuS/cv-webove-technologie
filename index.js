import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://bxkvjqcmykdnzjjinfzf.supabase.co'
const supabaseKey = "sb_secret_uFJ1FQFwU9lyd3-47YKrvQ_yb-LjS7e"
const supabase = createClient(supabaseUrl, supabaseKey)

let { data, error1 } = await supabase.auth.signInWithPassword({
    email: 'mvacha647@gmail.com',
    password: '123456789'
});

console.log(data);

async function loadItems() {
    const { data: items, error } = await supabase
        .from('items')
        .select('*');

    if (error) {
        console.error('Supabase error:', error);
        return;
    }

    console.log(items);
}

loadItems(); // Run it