-- All users with access tokens and address
    select 
-- u.*, at.*
    u.id,
    at.id,
    u.first_name,
    u.last_name,
    case when at.access_token is not null then "Yes" else "No" end as "Has_Access_Token",
    case when a.address_line_1 is not null then "Yes" else "No" end as "Has_Address",
    a.address_line_1,
    at.access_token
from isnyhwte_qa_taltek.users u
left join 
    isnyhwte_qa_taltek.access_token at
    on u.id = at.id
left join isnyhwte_qa_taltek.address a
    on u.id = a.user_id
order by 
    case when at.access_token is not null then "Yes" else "No" end desc,
    case when a.address_line_1 is not null then "Yes" else "No" end desc