import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'skills',
  title: 'Skills',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string'}),
    defineField({name: 'priority', title: 'Priority', type: 'number'}),
    defineField({name: 'icon', title: 'Icon', type: 'image', options: {hotspot: true}}),
    defineField({name: 'bgColor', title: 'BgColor', type: 'string'}),
  ],
})
