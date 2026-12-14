import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,n,r}from"./iframe-CPEeLDDM.js";import{n as i,t as a}from"./Button-Cb3S5lNq.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),o=t(),s=r.meta({title:`Простые/Button`,component:a,args:{children:`Крутить кейс`,variant:`primary`,size:`md`,disabled:!1,fullWidth:!1},argTypes:{children:{control:`text`},variant:{control:`select`,options:[`primary`,`secondary`,`ghost`,`danger`]},size:{control:`select`,options:[`sm`,`md`,`lg`]}},parameters:{docs:{description:{component:`Кнопка. Вариант, размер и ширина приходят пропсами. Цвет и базовая высота берутся из темы.`}}}}),c=s.story(),l=s.story({render:()=>(0,o.jsxs)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`},children:[(0,o.jsx)(a,{variant:`primary`,children:`Основная`}),(0,o.jsx)(a,{variant:`secondary`,children:`Вторичная`}),(0,o.jsx)(a,{variant:`ghost`,children:`Прозрачная`}),(0,o.jsx)(a,{variant:`danger`,children:`Опасная`})]})}),u=s.story({render:()=>(0,o.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`},children:[(0,o.jsx)(a,{size:`sm`,children:`Малая`}),(0,o.jsx)(a,{size:`md`,children:`Средняя`}),(0,o.jsx)(a,{size:`lg`,children:`Крупная`})]})}),d=s.story({args:{disabled:!0,children:`Недоступно`}}),f=[`Playground`,`Variants`,`Sizes`,`Disabled`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story()`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button variant="primary">Основная</Button>
      <Button variant="secondary">Вторичная</Button>
      <Button variant="ghost">Прозрачная</Button>
      <Button variant="danger">Опасная</Button>
    </div>
  ),
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button size="sm">Малая</Button>
      <Button size="md">Средняя</Button>
      <Button size="lg">Крупная</Button>
    </div>
  ),
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { disabled: true, children: 'Недоступно' },
})`,...d.input.parameters?.docs?.source}}}})))()}p();export{d as Disabled,c as Playground,u as Sizes,l as Variants,f as __namedExportsOrder};